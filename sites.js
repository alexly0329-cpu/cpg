// The Sites page: pick a site, see its timeline below the map and its analysis beside it.
// EIA records come from /api/sites. Researched events, opportunities and risks are in research.js.

const SITE_KM = 0.5; // a planned project this close to an old plant counts as the same site
const MONTHS = "January February March April May June July August September October November December".split(" ");
const PLANNED_STATUS = {
  P: "Planned, approvals not started", L: "Approvals pending, not under construction", T: "Approvals received, not under construction",
  U: "Under construction, half built or less", V: "Under construction, more than half built", TS: "Built, not yet operating", OT: "Other",
};
const TOOLS = { "Site boundary": "area", "Data hall": "area", Building: "area", Substation: "area", "Solar array": "area", "Laydown area": "area", "Access road": "line", "Transmission line": "line" };
const LINES = ["line", "cable"];
const NOW = new Date();
const TODAY = { kind: "now", date: NOW.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }), title: "Today" };

let sites = [];
let site;
let map;
let track = 0;
let tab = "good";
let satellite = true;
let tags = [];
let drawing;

const available = (g) => g.status === "OP" || g.status === "SB";
const button = (textContent, onclick, props = {}) => make("button", { type: "button", textContent, onclick, ...props });
const cite = (source) => (source ? [" ", make("a", { href: source[1], target: "_blank", rel: "noopener", textContent: source[0] })] : []);
const kilometers = (a, b) => apart([[0, 0], [0, 0]], [b, b].map(flatten(a))) / 1000;
const yearRange = (gens) => { const a = gens[0].year, b = gens.at(-1).year; return a === b ? `${a}` : `${a} to ${b}`; };

// 1. Group EIA's rows into sites: planned projects first, then old plants. An old plant joins a project that is next to it.
function group(rows) {
  const byPlant = Map.groupBy(rows, (r) => r.plant_id);
  return [...byPlant].map(([id, gens]) => ({ id, name: gens[0].name.replace(" (CT)", ""), at: gens[0].latitude === null ? null : [gens[0].longitude, gens[0].latitude], gens, mw: totalMw(gens) }));
}
function buildSites({ generators, planned }) {
  const list = group(planned).map((p) => ({ id: p.id, name: p.name, at: p.at, projects: p.gens }));
  for (const plant of group(generators).filter((p) => hasTimeline(p.gens[0].year))) {
    const host = list.find((s) => s.projects.length && s.at && plant.at && kilometers(s.at, plant.at) <= SITE_KM);
    if (host) Object.assign(host, { id: plant.id, name: plant.name, plant });
    else list.push({ id: plant.id, name: plant.name, at: plant.at, plant, projects: [] });
  }
  for (const s of list) {
    s.old = s.plant?.gens.filter((g) => hasTimeline(g.year)) ?? [];
    s.mw = totalMw(s.projects) || totalMw(s.old);
    s.study = STUDIES[s.id];
    s.tracks = (s.study?.tracks ?? eiaTracks(s)).map((t) => ({ ...t, events: withToday(t.events) }));
  }
  // The map and the drawing tool need a location. Every site has one today.
  return list.filter((s) => s.at || console.warn(`no location, left out: ${s.name}`)).sort((a, b) => b.mw - a.mw);
}

// shortcut: a researched "next" event stays after today even once its date passes. Update research.js when that happens.
function withToday(events) {
  const last = events.findLastIndex((e) => e.kind === "done" || e.kind === "moved" || e.passed);
  return events.toSpliced(last + 1, 0, TODAY);
}

function eiaTracks({ projects, plant }) {
  const tracks = [];
  if (projects.length) {
    const first = projects[0];
    const passed = new Date(first.year, first.month, 1) <= NOW; // the stated month is over
    const date = `${MONTHS[first.month - 1].slice(0, 3)} ${first.year}`;
    tracks.push({ name: "New project", note: "Only EIA's latest record is loaded. Earlier events have not been researched.", events: [
      { kind: "gap", date: "Not researched", title: "Announced", text: "The announcement date has not been looked up for this site." },
      { kind: "done", date: "Oct 2026", title: `Latest record: ${format(totalMw(projects), 1)} MW`, text: `${projects.map((n) => `${format(n.mw, 1)} MW ${n.technology.toLowerCase()}`).join(" and ")}. ${PLANNED_STATUS[first.status] ?? first.status}.`, source: EIA },
      passed
        ? { kind: "gap", passed, date, title: "Stated opening", text: "This month has passed. EIA's October 2026 file cannot show whether the project opened.", source: EIA }
        : { kind: "next", date, title: "Operating", text: "This is the opening date the owner gave EIA. It is a plan, not a result.", source: EIA },
    ] });
  }
  if (plant) {
    const on = plant.gens.filter(available);
    const closing = plant.gens.filter((g) => g.close_year);
    tracks.push({ name: "Old plant", note: "Only EIA records are loaded. Other events have not been researched.", events: [
      ...[...Map.groupBy(plant.gens, (g) => g.year)].map(([year, gens]) => ({ kind: "done", date: `${year}`, title: gens.length === 1 ? `Unit ${gens[0].generator_id} opens` : `${gens.length} units open`, text: `${format(totalMw(gens), 1)} MW, ${[...new Set(gens.map((g) => FUELS.find((f) => f.match.test(g.technology)).name.toLowerCase()))].join(" and ")}.`, source: EIA })),
      { kind: "done", date: "Oct 2026", title: on.length === plant.gens.length ? "Still available" : on.length ? "Partly out of service" : "Out of service", text: `EIA lists ${format(totalMw(on), 1)} of ${format(plant.mw, 1)} MW as available.`, source: EIA },
      closing.length
        ? { kind: "next", date: `${closing[0].close_year}`, title: "Closing", text: `The owner told EIA that ${closing.map((g) => `unit ${g.generator_id} closes in ${g.close_year}`).join(", ")}.`, source: EIA }
        : { kind: "gap", date: "No date", title: "Closing", text: "EIA has no closing date for the units here.", source: EIA },
    ] });
  }
  return tracks;
}

// 2. What the visitor did at a site: statuses, shapes, notes. Kept in this browser only.
const work = {};
let saveFailed = false;
function mine() {
  if (!work[site.id]) {
    let saved;
    try { saved = JSON.parse(localStorage.getItem(`grid-site-${site.id}`)); } catch { /* storage is off or the text is damaged: start empty */ }
    work[site.id] = { status: {}, shapes: [], notes: "", stage: "Prospecting", ...saved, open: new Set(["ready"]) };
  }
  return work[site.id];
}
function save() {
  const { open, ...rest } = mine();
  try { localStorage.setItem(`grid-site-${site.id}`, JSON.stringify(rest)); saveFailed = false; } catch { saveFailed = true; }
}

// 3. The timeline.
function drawTimeline(pick) {
  const t = site?.tracks[track];
  $("marks").hidden = $("tracks").hidden = !t;
  $("events").replaceChildren();
  $("detail").replaceChildren();
  if (!t) { $("note").textContent = "Choose a site to see its timeline, from announcement to operating."; return; }

  $("tracks").replaceChildren(...site.tracks.map((x, i) => {
    const b = button(x.name, () => { track = i; drawTimeline(); $("tracks").children[i].focus(); });
    b.setAttribute("aria-pressed", i === track);
    return b;
  }));
  $("note").textContent = t.note;
  const today = t.events.indexOf(TODAY);
  const chosen = pick ?? Math.max(0, t.events.findIndex((e) => e.kind === "moved"));
  $("events").append(...t.events.map((e, i) => {
    const b = make("button", { type: "button", disabled: e === TODAY, onclick: () => { drawTimeline(i); $("events").children[i].firstChild.focus(); } },
      make("i", { className: "mark" }), make("span", { className: "date", textContent: e.date }), make("span", { className: "name", textContent: e.title }));
    if (e !== TODAY) b.setAttribute("aria-pressed", i === chosen);
    return make("li", { className: `${e.kind} ${i >= today ? "ahead" : ""}` }, b);
  }));
  const e = t.events[chosen];
  $("detail").append(make("b", { textContent: `${e.title}, ${e.date}. ` }), e.text, ...cite(e.source));

  const strip = $("events"), li = strip.children[chosen];
  if (pick !== undefined && (li.offsetLeft < strip.scrollLeft || li.offsetLeft + li.offsetWidth > strip.scrollLeft + strip.clientWidth)) strip.scrollLeft = li.offsetLeft - 24;
}

// 4. Drawing on the map, with acres and distances.
const isArea = (shape) => TOOLS[shape.type] === "area";
const feet = (meters) => { const ft = meters * 3.28084; return ft < 1000 ? `${format(ft)} ft` : `${format(ft / 5280, 1)} mi`; };
const hasPower = () => site.name === "Middletown"; // power.js covers the area around Middletown only
function closest(points, kinds, area) {
  return POWER.features.filter((f) => kinds.includes(f.properties.kind))
    .map((f) => ({ ...f.properties, m: apart(points, f.geometry.coordinates.map(flatten(site.at)), area) }))
    .sort((a, b) => a.m - b.m)[0];
}
function measure(shape) {
  const area = isArea(shape), points = shape.coords.map(flatten(site.at));
  const size = area ? `${format(squareMeters(points) / 4046.856, 1)} acres` : `${feet(lengthOf(points))} long`;
  if (!hasPower()) return `${size}. Power lines are not loaded for this site.`;
  const line = closest(points, LINES, area), sub = closest(points, ["substation"], area);
  return `${size}. ${line.m < 1 ? "A line crosses it" : `${feet(line.m)} to the nearest line`} (${line.kv} kV). ${sub.m < 1 ? `Overlaps ${sub.name}` : `${feet(sub.m)} to ${sub.name}`} (${sub.kv} kV).`;
}
function shapesOnMap() {
  const list = [...(site ? mine().shapes : []), ...(drawing?.coords.length ? [drawing] : [])];
  return { type: "FeatureCollection", features: list.map((s) => {
    const closed = String(s.coords[0]) === String(s.coords.at(-1)) && s.coords.length > 1;
    const geometry = isArea(s) && s.coords.length > 2
      ? { type: "Polygon", coordinates: [closed ? s.coords : [...s.coords, s.coords[0]]] }
      : { type: "LineString", coordinates: s.coords.length > 1 ? s.coords : [s.coords[0], s.coords[0]] };
    return { type: "Feature", properties: {}, geometry };
  }) };
}
function redraw() {
  map?.getSource("shapes")?.setData(shapesOnMap());
  $("finish").hidden = $("hint").hidden = !drawing;
  if (map) map.getCanvas().style.cursor = drawing ? "crosshair" : "";
  if (!drawing) return;
  const n = drawing.coords.length;
  $("finish").disabled = n < (isArea(drawing) ? 3 : 2);
  $("hint").textContent = `${drawing.type}: click ${isArea(drawing) ? "each corner" : "along the route"}, then Finish. ${n} ${n === 1 ? "point" : "points"}.`;
}
function stopDrawing() { drawing = undefined; $("tool").value = ""; redraw(); }
$("tool").append(...Object.keys(TOOLS).map((t) => make("option", { textContent: t })));
$("tool").onchange = () => { drawing = $("tool").value ? { type: $("tool").value, coords: [] } : undefined; redraw(); };
$("finish").onclick = () => {
  const { type, coords } = drawing;
  mine().shapes.push({ type, coords: isArea(drawing) ? [...coords, coords[0]] : coords });
  save();
  mine().open.add("draw");
  tab = "due";
  stopDrawing();
  drawSide();
  $("side").querySelector('[data-k="draw"]').scrollIntoView({ block: "nearest" });
};
$("undo").onclick = () => {
  if (drawing) drawing.coords.pop();
  else { mine().shapes.pop(); save(); drawSide(); }
  redraw();
};
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && drawing) stopDrawing(); });

// 5. The side panel.
const STEPS = ["Not started", "In progress", "Done", "N/A"];
const point = (p) => make("article", { className: "point" }, make("h3", {}, p.title, make("span", { className: "tag", textContent: p.tag })), make("p", {}, p.text, ...cite(p.source)));
const row = (name, text, action, ok) => make("div", { className: `row ${ok ? "ok" : ""}` },
  make("div", {}, make("b", { textContent: name }), ...(text ? [make("small", { textContent: text })] : [])), ...(action ? [action] : []));
const choice = (label, options, value, onpick) => {
  const s = make("select", { ariaLabel: label, onchange: () => onpick(s.value) }, ...options.map((o) => make("option", { textContent: o })));
  s.value = value;
  return s;
};
const bar = (n, of) => { const fill = make("i"); fill.style.width = `${(n / of) * 100}%`; return make("div", { className: "bar" }, fill); };
function section(key, name, count, ...children) {
  const d = make("details", { open: mine().open.has(key) },
    make("summary", {}, make("span", { textContent: name }), make("span", { className: "mw", textContent: count })), make("div", { className: "body" }, ...children));
  d.ontoggle = () => { if (d.isConnected) mine().open[d.open ? "add" : "delete"](key); };
  d.dataset.k = key;
  return d;
}

function dueDiligence() {
  const w = mine();
  const statusOf = (item) => w.status[item] ?? "Not started";
  // The readiness documents and the checklist share one status per name, so a change shows in both. Names keep focus apart.
  const statusRow = (item, place) => row(item, undefined, choice(`${item}, ${place}`, STEPS, statusOf(item), (v) => { w.status[item] = v; save(); drawSide(`${item}, ${place}`); }), statusOf(item) === "Done");

  const others = sites.flatMap((s) => (s === site ? [] : s.projects)).filter((n) => n.latitude !== null && kilometers([n.longitude, n.latitude], site.at) <= 16.09);
  const here = [[0, 0], [0, 0]];
  const line = hasPower() && closest(here, LINES), sub = hasPower() && closest(here, ["substation"]);
  const facts = [
    ["Location", `${site.at[1]}, ${site.at[0]}. EIA`, true],
    ["Nearest line", line ? `${line.kv} kV, ${feet(line.m)}. OpenStreetMap` : "Not loaded for this site", !!line],
    ["Nearest substation", sub ? `${sub.name}, ${sub.kv} kV, ${sub.m < 1 ? "site is inside it" : feet(sub.m)}. OpenStreetMap` : "Not loaded for this site", !!sub],
    ["Fiber, county share", "Not loaded", false],
    ["Other planned projects within 10 mi", `${others.map((n) => `${n.name}, ${format(n.mw, 1)} MW`).join("; ") || "None"}. EIA list, not the grid queue`, true],
  ];
  const documents = ["Site control", "Feasibility study", "Resource assessment", "Market studies", "Formation documents"];
  const next = documents.find((d) => statusOf(d) !== "Done");
  const score = facts.filter((f) => f[2]).length + documents.filter((d) => statusOf(d) === "Done").length;
  const items = Object.values(CHECKLIST).flat();
  const finished = (list) => list.filter((x) => ["Done", "N/A"].includes(statusOf(x))).length;

  return [
    section("ready", "Readiness", `${score} of 10`, bar(score, 10),
      make("p", { textContent: next ? `Next step: ${next.toLowerCase()}.` : "All five documents are done." }),
      make("h4", { textContent: "What a funder asks first" }), ...facts.map(([name, text, ok]) => row(name, text, undefined, ok)),
      make("h4", { textContent: "Documents" }), ...documents.map((d) => statusRow(d, "readiness"))),
    section("list", "Checklist", `${finished(items)} of ${items.length}`, bar(finished(items), items.length),
      ...Object.entries(CHECKLIST).flatMap(([name, list]) => [make("h4", { textContent: `${name}, ${finished(list)} of ${list.length}` }), ...list.map((x) => statusRow(x, "checklist"))])),
    section("draw", "Site drawing", `${w.shapes.length}`,
      ...(w.shapes.length
        ? w.shapes.map((s, i) => row(s.type, measure(s), button("Remove", () => { w.shapes.splice(i, 1); save(); redraw(); drawSide(); }, { className: "act" })))
        : [make("p", { textContent: "Use Draw on the map to mark the boundary, buildings, roads and lines. Acres and distances appear here." })]),
      ...(hasPower() ? [make("p", { className: "quiet" }, "Distances use mapped lines within 2.5 miles. ", make("a", { href: "https://www.openstreetmap.org/copyright", textContent: "© OpenStreetMap contributors" }))] : [])),
    section("records", "Linked records", `${site.projects.length + (site.plant ? 1 : 0)}`,
      ...site.projects.map((n) => row(n.name, `${format(n.mw, 1)} MW ${n.technology.toLowerCase()}. ${n.owner}. EIA plant ${n.plant_id}`)),
      ...(site.plant ? [row(site.plant.name, `${format(site.plant.mw, 1)} MW. ${site.plant.gens[0].owner}. EIA plant ${site.plant.id}`)] : [])),
    section("notes", "Notes", "", make("textarea", { value: w.notes, ariaLabel: "Notes", oninput: (e) => { w.notes = e.target.value; save(); } })),
    section("details", "Details", w.stage,
      row("Stage", undefined, choice("Stage", ["Prospecting", "Development", "Financing", "Construction", "Operating"], w.stage, (v) => { w.stage = v; save(); drawSide("Stage"); })),
      row("Coordinates", `${site.at[1]}, ${site.at[0]}`)),
    make("p", { className: "quiet", textContent: saveFailed ? "Your browser blocked saving. Changes will be lost when you leave." : "Your statuses, drawings and notes are saved in this browser only." }),
  ];
}

function siteList(title, list) {
  return [make("h2", { textContent: title }), make("ul", { className: "pick-list" }, ...list.map((s) => make("li", {},
    make("button", { type: "button", onclick: () => choose(s) },
      make("b", { textContent: s.name }), make("span", { className: "mw", textContent: `${format(s.mw, 1)} MW` }),
      make("small", { textContent: s.projects.length ? `${s.projects.map((n) => n.technology).join(" and ")}. Stated opening ${s.projects[0].year}` : `Opened ${yearRange(s.old)}` })))))];
}

function drawSide(focus) {
  const top = $("side").scrollTop;
  if (!site) {
    $("side").replaceChildren(make("div", { className: "pane" },
      ...siteList("Planned projects", sites.filter((s) => s.projects.length)), make("br"), ...siteList("Plants 50 years or older", sites.filter((s) => !s.projects.length))));
    return;
  }
  const names = { good: "Opportunities", bad: "Risks", due: "Due diligence" };
  const tabs = make("div", { className: "tabs3", role: "group", ariaLabel: "Analysis" }, ...Object.entries(names).map(([k, name], i) => {
    const b = button(site.study && k !== "due" ? `${name} ${site.study[k].length}` : name, () => { tab = k; drawSide(); $("side").scrollTop = 0; $("side").querySelector(".tabs3").children[i].focus(); });
    b.setAttribute("aria-pressed", k === tab);
    return b;
  }));
  let content;
  if (tab === "due") content = dueDiligence();
  else if (site.study) content = [...(tab === "bad" ? [make("p", { className: "lead", textContent: site.study.question })] : []), ...site.study[tab].map(point)];
  else content = [make("p", { className: "lead", textContent: `${names[tab]} have not been researched for this site.` })];
  $("side").replaceChildren(tabs, make("div", { className: "pane" }, ...content));
  $("side").scrollTop = top;
  if (focus) $("side").querySelector(`[aria-label="${focus}"]`)?.focus();
}

// 6. The map: dots for the whole state, or satellite photos of one site.
function pin(at, className, text, offset) {
  const dot = new maplibregl.Marker({ element: make("div", {}, make("div", { className })) });
  const label = new maplibregl.Marker({ element: make("div", { className: "dot-label", textContent: text }), offset });
  return [dot, label].map((m) => m.setLngLat(at).addTo(map));
}
function updateMap(jump) {
  if (!map) return;
  const show = (id, on) => map.setLayoutProperty(id, "visibility", on ? "visible" : "none");
  for (const t of tags) t.remove();
  tags = [];
  show("photo", site && satellite);
  show("sites", !site);
  for (const id of ["power-edge", "power"]) show(id, site && hasPower());
  if (site) {
    if (site.plant?.at) tags.push(...pin(site.plant.at, "sign", site.plant.name, [0, -24]));
    if (site.projects.length) tags.push(...pin([site.projects[0].longitude, site.projects[0].latitude], "new-project", `${site.projects[0].name}, planned`, [0, 24]));
    map.easeTo({ center: site.at, zoom: 15.4, offset: [0, innerWidth <= 800 ? 20 : 0], duration: jump ? 0 : 1600 });
  } else map.fitBounds(CONNECTICUT, { padding: 40, animate: !jump });
  redraw();
}
async function drawMap() {
  const m = new maplibregl.Map({ container: "map", style: await mapStyle({ closeUp: true }), bounds: CONNECTICUT, fitBoundsOptions: { padding: 40 } });
  m.addControl(new maplibregl.NavigationControl({ showCompass: false }), "bottom-right");
  await m.once("style.load");
  // The government's photos stop at zoom 16. Closer in, the map enlarges them.
  m.addSource("photo", { type: "raster", tiles: ["https://basemap.nationalmap.gov/arcgis/rest/services/USGSImageryOnly/MapServer/tile/{z}/{y}/{x}"], tileSize: 256, maxzoom: 16, attribution: "Imagery: USGS The National Map" });
  m.addLayer({ id: "photo", type: "raster", source: "photo", layout: { visibility: "none" } });
  m.addSource("power", { type: "geojson", data: POWER, attribution: '<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap contributors</a>' });
  const power = { type: "line", source: "power", filter: ["!=", ["get", "kind"], "plant"] };
  m.addLayer({ ...power, id: "power-edge", paint: { "line-color": "#172720", "line-width": 4 } });
  m.addLayer({ ...power, id: "power", paint: { "line-color": ["case", ["==", ["get", "kind"], "substation"], "#A5C5DF", "#F4F2E9"], "line-width": 2 } });
  m.addSource("shapes", { type: "geojson", data: { type: "FeatureCollection", features: [] } });
  m.addLayer({ id: "shape-fill", type: "fill", source: "shapes", filter: ["==", ["geometry-type"], "Polygon"], paint: { "fill-color": "#D3BD55", "fill-opacity": 0.35 } });
  m.addLayer({ id: "shape-edge", type: "line", source: "shapes", layout: { "line-cap": "round" }, paint: { "line-color": "#D3BD55", "line-width": 3 } });
  m.addSource("sites", { type: "geojson", data: { type: "FeatureCollection", features: sites.map((s) => ({ type: "Feature", geometry: { type: "Point", coordinates: s.at }, properties: { id: s.id, mw: s.mw, planned: s.projects.length > 0 } })) } });
  m.addLayer({ id: "sites", type: "circle", source: "sites", layout: { "circle-sort-key": ["-", ["get", "mw"]] }, paint: {
    "circle-radius": ["max", 7, ["*", 0.7, ["sqrt", ["get", "mw"]]]],
    "circle-color": ["case", ["get", "planned"], css("--map-land"), css("--ink")],
    "circle-stroke-color": css("--ink"), "circle-stroke-width": ["case", ["get", "planned"], 3, 1], "circle-opacity": 0.85 } });
  const siteAt = (e) => !site && m.queryRenderedFeatures(e.point, { layers: ["sites"] })[0];
  m.on("click", (e) => {
    if (drawing) { drawing.coords.push(e.lngLat.toArray()); redraw(); return; }
    const hit = siteAt(e);
    if (hit) choose(sites.find((s) => s.id === hit.properties.id));
  });
  m.on("dblclick", (e) => { if (drawing) e.preventDefault(); });
  m.on("mousemove", (e) => { if (!drawing) m.getCanvas().style.cursor = siteAt(e) ? "pointer" : ""; });
  map = m;
  updateMap(true);
}

// 7. Choosing a site changes the whole page. The address keeps the choice, so a site can be linked.
function choose(s, { jump = false, record = true } = {}) {
  site = s;
  track = 0;
  tab = "good";
  stopDrawing();
  $("all").hidden = $("tools").hidden = !s;
  document.body.classList.toggle("state", !s);
  map?.resize();
  $("kicker").textContent = s ? "Site" : "Connecticut";
  $("name").textContent = s ? s.name : "Choose a site";
  $("sub").textContent = !s ? "Click a dot or a name in the list."
    : s.projects.length ? `${format(totalMw(s.projects), 1)} MW of ${s.projects.map((n) => n.technology.toLowerCase()).join(" and ")} planned${s.plant ? ` beside ${format(totalMw(s.old), 1)} MW of old generators` : ""}.`
      : `${format(s.mw, 1)} MW, 50 years or older. No project on EIA’s planned list within 500 m.`;
  document.title = `${s ? `${s.name} timeline` : "Site timelines"} | Grid`;
  if (record) history.pushState(null, "", s ? `?plant=${s.id}` : location.pathname);
  drawTimeline();
  $("events").scrollLeft = 0;
  drawSide();
  $("side").scrollTop = 0;
  updateMap(jump);
}
function chooseFromAddress() {
  const id = Number(new URLSearchParams(location.search).get("plant"));
  choose(sites.find((s) => s.id === id || s.projects.some((n) => n.plant_id === id)), { jump: true, record: false });
}
addEventListener("popstate", chooseFromAddress);
$("all").onclick = () => choose();
const nameBase = () => { $("base").textContent = satellite ? "Map view" : "Satellite view"; };
$("base").onclick = () => { satellite = !satellite; nameBase(); map?.setLayoutProperty("photo", "visibility", satellite ? "visible" : "none"); };
nameBase();

async function start() {
  const response = await fetch("/api/sites");
  if (!response.ok) throw new Error(`/api/sites answered ${response.status}`);
  sites = buildSites(await response.json());
  chooseFromAddress();
  await drawMap();
}
start().catch((error) => {
  console.error(error);
  if (sites.length === 0) $("sub").textContent = "The sites could not be loaded. Try again in a few minutes.";
});
