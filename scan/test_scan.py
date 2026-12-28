"""Run with: python3 scan/test_scan.py"""
import datetime as dt
import scan


def plant(**changes):
    return {"name": "Test Solar", "place": "Lake, OH", "owner": "Test LLC", "tech": ["Solar Photovoltaic"], "mw": 100, "status": "T", "date": "2027-01"} | changes


def eia(old, new, cancelled=()):
    found = scan.compare_eia({"planned": old, "cancelled": []}, {"planned": new, "cancelled": list(cancelled)})
    return [len(lines) for lines in found.values()]  # new, slipped, cancelled


assert eia({}, {"1": plant()}) == [1, 0, 0]
assert eia({}, {"1": plant(mw=19)}) == [0, 0, 0]
assert eia({"1": plant()}, {"1": plant()}) == [0, 0, 0]
assert eia({"1": plant()}, {"1": plant(date="2027-06")}) == [0, 0, 0]
assert eia({"1": plant()}, {"1": plant(date="2027-07")}) == [0, 1, 0]
assert eia({"1": plant()}, {"1": plant(date="2028-01", status="U")}) == [0, 0, 0]
assert eia({"1": plant()}, {}, ["1"]) == [0, 0, 1]
assert eia({"1": plant()}, {}, []) == [0, 0, 0]

assert scan.sort_news("County approves 200 MW solar project in Ohio", "") == "News: new or moving"
assert scan.sort_news("Developer cancels wind project", "The Iowa plan had approval.") == "News: possible trouble"
assert scan.sort_news("Developer cancels wind project", "The site is in Spain. It cost US$20 million.") is None
assert scan.sort_news("Texas school board approves budget", "") is None

assert scan.clean("<b>@someone</b> [x](y)\n#1") == "@\u200bsomeone \\[x\\](y) \\#1"
assert scan.link("a", "https://x.com/a) b") == "[a](https://x.com/a%29%20b)"
assert scan.size("Massachusetts council approves agreement for 2,800MWh Jupiter BESS") is None
assert scan.size("Indiana’s Mammoth 1.3 GW solar project") == 1300
assert scan.size("Lightshift ink contract for 29-MW battery system") == 29
assert scan.size("New Jersey approves 810MW of BESS") == 810
assert scan.state_of("BlueWave closes financing across Massachusetts and New York") == "Massachusetts"
assert scan.state_of("Texas floating solar project") == "Texas"
assert scan.fuel_of("six Xcel BESS project PPAs") == "battery"
assert scan.fuel_of("Batteries and Solar Photovoltaic") == "mixed"
assert scan.fuel_of("Texas approves Amazon-Vistra nuclear deal") == "nuclear"

# Each change on the federal list is one lead, with its place split out.
found = scan.compare_eia({"planned": {}, "cancelled": []}, {"planned": {"7": plant(at=[-81.5, 41.6])}, "cancelled": []})
item = found["New on the federal list"][0]
assert (item["id"], item["state"], item["county"], item["at"], item["fuel"]) == ("eia-7-federal-new", "OH", "Lake", [-81.5, 41.6], "solar")

# leads.json: new leads are added with no verdict, old verdicts stay, and leads older than 90 days go.
now = dt.datetime(2026, 12, 27, tzinfo=dt.timezone.utc)
old = [{"id": "a", "found": "2026-12-24", "kind": "moving", "verdict": {"call": "map"}},
       {"id": "b", "found": "2026-09-01", "kind": "moving", "verdict": None}]
news = {"News: new or moving": [scan.lead("moving", "line", id="a", link="https://x.com/a", title="Again"),
                                scan.lead("trouble", "line", id="c", link="https://x.com/c", title="New", mw=None)]}
leads = scan.update_leads(old, news, now, check=lambda url: True)
assert [x["id"] for x in leads] == ["c", "a"]
assert leads[1]["verdict"] == {"call": "map"} and "title" not in leads[1]
assert leads[0] == {"kind": "trouble", "id": "c", "link": "https://x.com/c", "title": "New", "found": "2026-12-27", "opens": True, "verdict": None}
print("ok")
