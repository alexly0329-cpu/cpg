"""Daily scan for new, slipped and cancelled US power projects. Python standard library only.

Compares public sources with scan/state.json, then writes what changed to report.md (first line is the title).
No report.md means nothing changed. The exit code is 1 if a source could not be read.
Every lead also goes into leads.json, which the Leads page of the site shows. A lead keeps its verdict
(set by hand after checking it) for as long as it stays in the file.
"""
import datetime as dt
import html
import io
import json
import pathlib
import re
import sys
import time
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
import zipfile
from email.utils import parsedate_to_datetime

STATE = pathlib.Path(__file__).with_name("state.json")
REPORT = pathlib.Path("report.md")
LEADS = STATE.parent.parent / "leads.json"
KEEP_DAYS = 90  # leads older than this leave leads.json
MIN_MW = 20
SLIP_MONTHS = 6
LINES = 60  # per section, so the issue stays readable and under GitHub's size limit

EIA = "https://www.eia.gov/electricity/data/eia860m/"
NY = "https://data.ny.gov/resource/dprp-55ye.json?$limit=5000"
NY_PAGE = "https://data.ny.gov/d/dprp-55ye"
FEEDS = {
    "Energy-Storage.news": "https://www.energy-storage.news/feed/",
    "Canary Media": "https://www.canarymedia.com/rss.rss",
    "pv magazine USA": "https://pv-magazine-usa.com/feed/",
    "Utility Dive": "https://www.utilitydive.com/feeds/news/",
    "Solar Power World": "https://www.solarpowerworldonline.com/feed/",
    "POWER": "https://www.powermag.com/feed/",
}

# The feeds refuse Python's standard client name. eia.gov refuses any other, so only the feeds get this.
FEED_HEADERS = {"User-Agent": "grid-daily-scan/1.0"}

# Least advanced first.
STATUS = {"P": "no approvals yet", "L": "approvals pending", "T": "approved, not started", "U": "under construction", "V": "under construction", "TS": "built, not yet running"}

STATES = "Alabama|Alaska|Arizona|Arkansas|California|Colorado|Connecticut|Delaware|Florida|Georgia|Hawaii|Idaho|Illinois|Indiana|Iowa|Kansas|Kentucky|Louisiana|Maine|Maryland|Massachusetts|Michigan|Minnesota|Mississippi|Missouri|Montana|Nebraska|Nevada|New Hampshire|New Jersey|New Mexico|New York|North Carolina|North Dakota|Ohio|Oklahoma|Oregon|Pennsylvania|Rhode Island|South Carolina|South Dakota|Tennessee|Texas|Utah|Vermont|Virginia|Washington|West Virginia|Wisconsin|Wyoming"
PLACE = re.compile(rf"\b({STATES})\b|\bU\.S\.|\bUS\b(?!\$)")
POWER = re.compile(r"\b(solar|wind|batter(y|ies)|BESS|energy storage|storage project|nuclear|SMRs?|geothermal|hydro\w*|(gas|power|coal) plants?)\b", re.I)
STUCK = re.compile(r"\b(cancel\w*|withdr[ae]w\w*|delay\w*|paus(e|es|ed)|stall\w*|scrap\w*|reject\w*|den(y|ies|ied)|oppos\w*|sues?|lawsuit|moratorium|bans?|postpone\w*|abandon\w*|halt\w*|block(s|ed)|dies|insolvency|bankruptcy|creditor)\b", re.I)
NEW = re.compile(r"\b(approv\w*|propos\w*|permits?|plans?|announc\w*|unveil\w*|files?|financ\w*|raises?|construction|break\w* ground|builds?|building|contract|PPAs?|deal|acqui\w*|advance\w*|project)\b", re.I)
SKIP = re.compile(r"\b(residential|rooftop|plug-in|balcony|homeowners?|homes|factory|modules?|webinar|podcast|interview|roundup)\b", re.I)


def fetch(url, headers={}):
    for last in (False, True):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=headers), timeout=60) as reply:
                return reply.read(), reply.headers.get_content_type()
        except OSError as error:
            if last or getattr(error, "code", 500) < 500:  # a refusal will not change in ten seconds
                raise
            time.sleep(10)


def clean(text):
    """Outside text goes into a GitHub issue: no markup, no links, nobody gets mentioned."""
    text = " ".join(re.sub(r"<[^>]+>", " ", html.unescape(text or "")).split())
    return re.sub(r"([\\`*_\[\]<>|#~])", r"\\\1", text).replace("@", "@\u200b")


def link(text, url):
    return f"[{clean(text)}]({urllib.parse.quote(url, safe=':/?&=%+,;~-._')})"


def months(date):
    return int(date[:4]) * 12 + int(date[5:7])


def size(text):
    """The first size stated in megawatts or gigawatts, such as "1.3 GW" or "29-MW". MWh does not count."""
    found = re.search(r"(\d[\d,]*(?:\.\d+)?)\s*-?\s*(GW|MW)(?![a-z])", text or "", re.I)
    if not found:
        return None
    mw = float(found[1].replace(",", "")) * (1000 if found[2].upper() == "GW" else 1)
    return round(mw, 1)


def state_of(text):
    found = re.search(rf"\b({STATES})\b", text or "")
    return found[1] if found else None


FUEL_WORDS = [("battery", r"batter|BESS|storage"), ("solar", r"solar"), ("wind", r"wind"), ("nuclear", r"nuclear|SMR"),
              ("gas", r"natural gas|gas plant|combustion turbine|combined cycle"), ("hydro", r"hydro"), ("geothermal", r"geothermal"), ("coal", r"coal")]


def fuel_of(text):
    """One word for the kind of power, from a title or a technology name. Several kinds read as "mixed"."""
    kinds = [name for name, words in FUEL_WORDS if re.search(words, text or "", re.I)]
    return kinds[0] if len(kinds) == 1 else ("mixed" if kinds else "other")


def lead(kind, line, **fields):
    """One lead: its line in the report and its record in leads.json."""
    return {"line": line, "kind": kind, **fields}


# Federal list (EIA-860M), once a month

def sheet(book, name):
    """The rows of one worksheet as dictionaries, using the header row that has a Plant ID."""
    main = "{http://schemas.openxmlformats.org/spreadsheetml/2006/main}"
    strings = ["".join(t.text or "" for t in item.iter(main + "t")) for item in ET.parse(book.open("xl/sharedStrings.xml")).getroot()]
    ids = {s.get("name"): s.get("{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id") for s in ET.parse(book.open("xl/workbook.xml")).getroot().iter(main + "sheet")}
    files = {r.get("Id"): r.get("Target") for r in ET.parse(book.open("xl/_rels/workbook.xml.rels")).getroot()}
    header = None
    for row in ET.parse(book.open("xl/" + files[ids[name]])).getroot().iter(main + "row"):
        cells = {}
        for cell in row.iter(main + "c"):
            value = cell.find(main + "v")
            if value is not None:
                cells[re.sub(r"\d", "", cell.get("r"))] = strings[int(value.text)] if cell.get("t") == "s" else value.text
        if header:
            record = {title: cells.get(column, "").strip() for column, title in header.items()}
            if record["Plant ID"].isdigit():
                yield record
        elif "Plant ID" in cells.values():
            header = {column: title.strip() for column, title in cells.items()}


def read_eia(data):
    book = zipfile.ZipFile(io.BytesIO(data))
    order = list(STATUS)
    planned = {}
    for r in sheet(book, "Planned"):
        status = re.match(r"\((\w+)\)", r["Status"])[1]
        date = f"{r['Planned Operation Year']}-{int(r['Planned Operation Month']):02}"
        p = planned.setdefault(r["Plant ID"], {"name": r["Plant Name"], "place": f"{r['County']}, {r['Plant State']}", "owner": r["Entity Name"], "tech": [], "mw": 0, "status": status, "date": date})
        try:
            p.setdefault("at", [round(float(r["Longitude"]), 5), round(float(r["Latitude"]), 5)])
        except (KeyError, ValueError):
            pass
        p["mw"] = round(p["mw"] + float(r["Nameplate Capacity (MW)"]), 1)
        p["date"] = max(p["date"], date)
        p["status"] = min(p["status"], status, key=order.index)
        if r["Technology"] not in p["tech"]:
            p["tech"].append(r["Technology"])
    cancelled = sorted({r["Plant ID"] for r in sheet(book, "Canceled or Postponed")}, key=int)
    if len(planned) < 500 or not cancelled:
        raise ValueError(f"the list looks incomplete: {len(planned)} planned, {len(cancelled)} cancelled")
    return {"planned": planned, "cancelled": cancelled}


def compare_eia(old, new):
    def found(key, p, kind, note):
        text = f"{clean(p['name'])}: {p['mw']:g} MW {clean(' and '.join(p['tech']).lower())}, {clean(p['place'])}. {note} Owner: {clean(p['owner']).rstrip('.')}."
        county, _, st = p["place"].rpartition(", ")
        return p["mw"], lead(kind, text, id=f"eia-{key}-{kind}", title=p["name"], detail=f"{note} Owner: {p['owner'].rstrip('.')}.",
                             source="Federal generator list (EIA-860M)", link=EIA, state=st, county=county, mw=p["mw"],
                             fuel=fuel_of(" ".join(p["tech"])), at=p.get("at"))

    fresh, slipped, gone = [], [], []
    for key, p in new["planned"].items():
        before = old["planned"].get(key)
        if p["mw"] < MIN_MW:
            continue
        if not before:
            fresh.append(found(key, p, "federal-new", f"Due {p['date']}, {STATUS[p['status']]}."))
        elif p["status"] in ("P", "L", "T") and months(p["date"]) - months(before["date"]) >= SLIP_MONTHS:
            slipped.append(found(key, p, "federal-slip", f"Opening moved from {before['date']} to {p['date']}, {STATUS[p['status']]}."))
    for key in set(new["cancelled"]) - set(old["cancelled"]):
        p = old["planned"].get(key)
        if p and key not in new["planned"] and p["mw"] >= MIN_MW:
            gone.append(found(key, p, "federal-cancel", f"Was due {p['date']}."))
    return {name: [item for _, item in sorted(items, key=lambda pair: pair[0], reverse=True)] for name, items in {
        "New on the federal list": fresh, "Opening date slipped": slipped, "Cancelled or postponed": gone}.items()}


def scan_eia(state):
    page = fetch(EIA)[0].decode("utf-8", "replace")
    files = re.findall(r'href="(/electricity/data/eia860m/xls/\w+\.xlsx)"', page)
    if not files:
        raise ValueError("no spreadsheet link on the page")
    old = state.get("eia")
    for file in files:  # newest first; a month that is not out yet leads to a web page
        if old and old["file"] == file:
            return {}
        data, kind = fetch(urllib.parse.urljoin(EIA, file))
        if "spreadsheet" in kind:
            new = {"file": file, **read_eia(data)}
            state["eia"] = new
            return compare_eia(old, new) if old else {}
    raise ValueError("no spreadsheet is out")


# New York State contract list, about once a week

def scan_ny(state):
    rows = json.loads(fetch(NY)[0])
    if len(rows) < 100:
        raise ValueError(f"the list looks incomplete: {len(rows)} rows")
    old, new = state.get("ny"), {}
    found = {"New York contract list": []}
    for r in sorted(rows, key=lambda r: (r["project_name"], r.get("solicitation_name", ""))):
        key = f"{r['project_name']} / {r.get('solicitation_name', '')}"
        new[key] = r["project_status"]
        before = old.get(key) if old else r["project_status"]
        if before != r["project_status"]:
            change = f"was {before}, now {r['project_status']}" if before else f"new, {r['project_status']}"
            text = f"{r['project_name']}: {r.get('new_renewable_capacity_mw', '?')} MW {r.get('renewable_technology', '')}, {r.get('county_province', '')}. Status: {change}. Developer: {r.get('developer_name', 'not given')}."
            try:
                mw = float(r.get("new_renewable_capacity_mw"))
            except (TypeError, ValueError):
                mw = None
            found["New York contract list"].append(lead("ny", clean(text), id=f"ny-{key}", title=r["project_name"],
                detail=f"Status: {change}. Developer: {r.get('developer_name', 'not given')}.", source="New York State contract list",
                link=NY_PAGE, state="NY", county=r.get("county_province"), mw=mw, fuel=fuel_of(r.get("renewable_technology", ""))))
    state["ny"] = new
    return found


# Energy news

def sort_news(title, about):
    """The section a story belongs in, or None."""
    if not POWER.search(title) or SKIP.search(title) or not PLACE.search(f"{title} {about}"):
        return None
    if STUCK.search(title):
        return "News: possible trouble"
    return "News: new or moving" if NEW.search(title) else None


def scan_feed(name, url, state, now):
    items = list(ET.fromstring(fetch(url, FEED_HEADERS)[0]).iter("item"))
    if not items:
        raise ValueError("the feed is empty")
    seen, found = state["news"], {}
    for item in items:
        title, address = (item.findtext("title") or "").strip(), (item.findtext("link") or "").strip()
        date = parsedate_to_datetime(item.findtext("pubDate"))
        section = sort_news(title, item.findtext("description") or "")
        if section and address.startswith("https://") and address not in seen and now - date < dt.timedelta(days=7):
            seen[address] = f"{date:%Y-%m-%d}"
            about = " ".join(re.sub(r"<[^>]+>", " ", html.unescape(item.findtext("description") or "")).split())
            text = html.unescape(title)
            found.setdefault(section, []).append(lead("trouble" if section == "News: possible trouble" else "moving",
                f"{link(title, address)}, {name}, {date.day} {date:%B}", id=address, title=text, detail=about[:280],
                source=name, link=address, published=f"{date:%Y-%m-%d}", state=state_of(f"{text} {about}"),
                mw=size(text) or size(about), fuel=fuel_of(text)))
    return found


def write_report(found, failed, now):
    sections = [f"## {name} ({len(lines)})\n\n" + "\n".join(f"- {item['line']}" for item in lines[:LINES]) + (f"\n- And {len(lines) - LINES} more, smaller ones." if len(lines) > LINES else "") for name, lines in found.items() if lines]
    if not sections:
        return None
    total = sum(map(len, found.values()))
    notes = f"Sources: [federal list]({EIA}), [New York State list]({NY_PAGE}) and {len(FEEDS)} energy news feeds. Found by keyword and by comparing lists. Nobody has checked these yet. They are on the site's Leads page, marked as not checked."
    if failed:
        notes += f"\n\nCould not be read today: {', '.join(failed)}."
    return f"Daily scan, {now.day} {now:%B %Y}: {total} to check\n\n" + "\n\n".join(sections + [notes]) + "\n"


def opens(url):
    """Whether a news link still opens. None when the site refuses automated readers, which says nothing about the story."""
    try:
        with urllib.request.urlopen(urllib.request.Request(url, headers=FEED_HEADERS), timeout=20) as reply:
            return reply.status < 400
    except OSError as error:
        code = getattr(error, "code", None)
        return False if code in (404, 410) else None


def update_leads(old, found, now, check=opens):
    """Adds today's leads to the ones already kept. A lead that is already there keeps its record and verdict."""
    today = f"{now:%Y-%m-%d}"
    cutoff = f"{now - dt.timedelta(days=KEEP_DAYS):%Y-%m-%d}"
    kept = [item for item in old if item["found"] >= cutoff]
    known = {item["id"] for item in kept}
    for items in found.values():
        for item in items:
            if item["id"] in known:
                continue
            known.add(item["id"])
            record = {key: value for key, value in item.items() if key != "line" and value not in (None, "")}
            record["found"] = today
            record["opens"] = check(item["link"]) if item["kind"] in ("trouble", "moving") else True
            record["verdict"] = None
            kept.append(record)
    return sorted(kept, key=lambda item: (item["found"], item.get("mw") or 0), reverse=True)


def main():
    now = dt.datetime.now(dt.timezone.utc)
    state = json.loads(STATE.read_text()) if STATE.exists() else {}
    state["news"] = {url: day for url, day in state.get("news", {}).items() if day > f"{now - dt.timedelta(days=30):%Y-%m-%d}"}
    jobs = {"Federal list": lambda: scan_eia(state), "New York State list": lambda: scan_ny(state)}
    jobs |= {name: lambda name=name, url=url: scan_feed(name, url, state, now) for name, url in FEEDS.items()}
    order = ["Opening date slipped", "Cancelled or postponed", "New on the federal list", "New York contract list", "News: possible trouble", "News: new or moving"]
    found, failed = {name: [] for name in order}, []
    for name, job in jobs.items():
        try:
            for section, lines in job().items():
                found[section] += lines
        except Exception as error:  # one broken source must not stop the others
            failed.append(name)
            print(f"::warning::{name}: {error!r}")
    old_leads = json.loads(LEADS.read_text())["leads"] if LEADS.exists() else []
    leads = update_leads(old_leads, found, now)
    LEADS.write_text(json.dumps({"updated": f"{now:%Y-%m-%d}", "failed": failed, "leads": leads}, ensure_ascii=True, indent=1) + "\n")
    REPORT.unlink(missing_ok=True)
    report = write_report(found, failed, now)
    if report:
        REPORT.write_text(report)
    STATE.write_text(json.dumps(state, ensure_ascii=False, indent=0) + "\n")
    print({name: len(lines) for name, lines in found.items()})
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
