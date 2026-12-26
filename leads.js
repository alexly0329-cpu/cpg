// The Leads page: every lead in leads.json, which the daily scan (scan/scan.py) updates. Helpers are in common.js.

const KINDS = {
  trouble: "Possible trouble", moving: "New or moving",
  "federal-new": "New on the federal list", "federal-slip": "Opening date slipped", "federal-cancel": "Cancelled or postponed", ny: "New York contract list",
};
const FILTERS = [
  ["", "All"], ["unchecked", "Not checked"], ["trouble", "Possible trouble"], ["moving", "New or moving"], ["federal", "Federal list"], ["ny", "New York list"],
];
const CALLS = { stalled: "Stalled project", lead: "On the map as a scan lead", skip: "Not on the map" };

let leads = [];
let filter = "";

const day = (date) => new Date(`${date}T12:00:00Z`).toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const short = (date) => new Date(`${date}T12:00:00Z`).toLocaleDateString("en-US", { day: "numeric", month: "short", timeZone: "UTC" });
const fits = (lead) => !filter || (filter === "unchecked" ? !lead.verdict : filter === "federal" ? lead.kind.startsWith("federal") : lead.kind === filter);

function verdict(lead) {
  const v = lead.verdict;
  if (!v) return make("p", { className: "verdict open" }, make("b", { textContent: "Not checked yet" }), "The scan found it by keyword. Nobody has read it.");
  const label = v.map ? make("a", { href: "./#stalled", textContent: CALLS[v.call] }) : CALLS[v.call] ?? v.call;
  return make("p", { className: `verdict ${v.call}` }, make("b", {}, label), `${v.note} Checked ${short(v.date)}.`);
}

function card(lead) {
  const title = lead.link?.startsWith("https://")
    ? make("a", { href: lead.link, target: "_blank", rel: "noopener", textContent: lead.title })
    : lead.title;
  const place = [lead.county, lead.state].filter(Boolean).join(", ");
  const facts = [KINDS[lead.kind], lead.source, lead.published && short(lead.published), place, lead.fuel !== "other" && lead.fuel].filter(Boolean).join(" · ");
  return make("li", { className: "lead" },
    make("div", { className: "lead-head" }, make("h3", {}, title), ...(lead.mw ? [make("span", { className: "mw", textContent: `${format(lead.mw)} MW` })] : [])),
    make("p", { className: "facts", textContent: facts }),
    ...(lead.detail && lead.kind !== "trouble" && lead.kind !== "moving" ? [make("p", { className: "detail", textContent: lead.detail })] : []),
    ...(lead.opens === false ? [make("p", { className: "detail", textContent: "The link did not open when the scan tried it." })] : []),
    verdict(lead));
}

function show(id) {
  filter = id;
  const list = leads.filter(fits);
  const days = [...new Set(list.map((l) => l.found))];
  $("days").replaceChildren(...(days.length ? days.map((d) => make("section", { className: "day" },
    make("h2", { textContent: `Found ${day(d)}` }),
    make("ul", {}, ...list.filter((l) => l.found === d).map(card)))) : [make("p", { className: "empty", textContent: "No leads to show here." })]));
  for (const button of $("kinds").children) button.setAttribute("aria-pressed", button.value === id);
}

async function start() {
  const response = await fetch("leads.json", { cache: "no-cache" });
  if (!response.ok) throw new Error(`leads.json answered ${response.status}`);
  const data = await response.json();
  leads = data.leads;
  const checked = leads.filter((l) => l.verdict);
  const mapped = checked.filter((l) => l.verdict.map).length;
  $("updated").textContent = `Daily scan leads / updated ${day(data.updated)}`;
  $("big").replaceChildren(format(leads.length), make("span", { textContent: leads.length === 1 ? "lead" : "leads" }));
  $("line").textContent = `${checked.length} checked, ${mapped} on the Stalled map.${data.failed?.length ? ` The last scan could not read: ${data.failed.join(", ")}.` : ""}`;
  $("kinds").append(...FILTERS.map(([value, textContent]) => make("button", { type: "button", value, textContent, onclick: () => show(value) })));
  show("");
}

start().catch((error) => {
  console.error(error);
  $("line").textContent = "The leads could not be loaded. Try again in a few minutes.";
});
