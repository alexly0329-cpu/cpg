// The stalled projects view of the home page: the same map, zoomed out to the country. The projects are in stalled-data.js.
// app.js owns the map and calls startStalled() and addStalledLayer().

const PROJECT_BOUNDS = [[-123, 29], [-70.5, 48.5]];
const FROM_YEAR = 2023;
const TO_YEAR = 2031;
const GROUPS = { stuck: "Looks stuck", moving: "Moving again", lead: "New scan lead" };

let group = "";
let openedFrom; // gets the focus back when the panel closes

const isStalled = () => location.hash === "#stalled";
const viewBounds = () => (isStalled() ? PROJECT_BOUNDS : CONNECTICUT);
const shownProjects = () => STALLED.filter((p) => !group || p.group === group);
const dot = (p) => make("i", { className: `dot ${p.group}` });

// How far the opening date moved.
function dateBar(p) {
  if (!p.to) return [make("span", { className: "dates" }, make("span", { textContent: `Opening date: ${p.current}` }))];
  const share = (years) => `${(years / (TO_YEAR - FROM_YEAR)) * 100}%`;
  const piece = (className, year, width) => {
    const i = make("i", { className });
    i.style.left = share(year - FROM_YEAR);
    if (width) i.style.width = share(width);
    return i;
  };
  return [
    make("span", { className: "bar" }, make("i", { className: "rail" }), ...(p.from ? [piece("slip", p.from, p.to - p.from), piece("first", p.from)] : []), piece("last", p.to)),
    make("span", { className: "dates" }, make("span", { textContent: `First: ${p.first}` }), make("span", { textContent: `Now: ${p.current}` })),
  ];
}
const summary = (p) => [
  make("span", { className: "about", textContent: `${p.mw ? `${format(p.mw)} MW ` : ""}${p.fuel}, ${p.county}, ${p.state}` }),
  make("span", { className: "status" }, dot(p), `${GROUPS[p.group]}. ${p.reason}`),
];

// The side panel shows either the list or one project.
function openPanel(title, body) {
  if ($("project-panel").hidden) openedFrom = document.activeElement;
  $("project-title").textContent = title;
  $("project-body").replaceChildren(body);
  $("project-panel").hidden = false;
  $("project-panel").scrollTop = 0;
  $("open-projects").setAttribute("aria-expanded", true);
  $("close-projects").focus();
}

function listProjects() {
  markDot("");
  openPanel("All projects", make("ul", { className: "project-list" }, ...STALLED.map((p) => make("li", {},
    make("button", { type: "button", onclick: () => showProject(p) }, make("span", { className: "name", textContent: p.name }), ...summary(p), ...dateBar(p))))));
  frame();
}

function showProject(p) {
  const part = (title, text, className = "") => make("div", { className }, make("h3", { textContent: title }), make("p", { textContent: text }));
  openPanel(p.name, make("div", { className: "project" }, ...summary(p), ...dateBar(p),
    part("Why it is on the list", p.why), part("Who owns it", p.owner), part("Check before you call", p.caution, "caution"),
    make("h3", { textContent: "Sources" }),
    make("ul", {}, ...p.sources.map(([textContent, href, read]) => make("li", {},
      make("a", { href, target: "_blank", rel: "noopener", textContent }), make("small", { textContent: read ? "Page read" : "Seen in search results only" }))))));
  markDot(p.id);
  const { top, right, bottom, left } = clearArea();
  map?.easeTo({ center: p.at, zoom: Math.max(map.getZoom(), 5.5), offset: [(left - right) / 2, (top - bottom) / 2] });
}

function closeProjects() {
  if ($("project-panel").hidden) return;
  $("project-panel").hidden = true;
  $("open-projects").setAttribute("aria-expanded", false);
  (openedFrom === document.body ? $("open-projects") : openedFrom).focus(); // a dot on the map cannot take the focus
  markDot("");
  frame();
}

const frame = () => map?.fitBounds(viewBounds(), { padding: clearArea() });
const markDot = (id) => { if (map?.getLayer("stalled")) map.setPaintProperty("stalled", "circle-stroke-width", ["case", ["==", ["get", "id"], id], 4, 1]); };

function setGroup(id) {
  group = id;
  const list = shownProjects();
  const ranked = id ? list : list.filter((p) => p.group !== "lead"); // the headline counts possible stalled projects only, unless leads are chosen
  $("stalled-big").replaceChildren(format(totalMw(ranked)), make("span", { textContent: "MW" }));
  const leads = list.filter((p) => p.group === "lead").length;
  const count = id === "lead" ? `${leads} new scan leads.` : id ? `${list.length} possible stalled projects.` : `${list.length - leads} possible stalled projects and ${leads} new scan leads.`;
  $("stalled-line").textContent = `${count} ${{ "": "Choose a dot to see why.", stuck: "No clear sign of progress.", moving: "They missed an earlier plan, and work has picked up.", lead: "Found by the daily scan and checked once. Some are built or are not power projects." }[id]}`;
  $("stalled-five").replaceChildren(...ranked.toSorted((a, b) => b.mw - a.mw).slice(0, 5).map((p) => make("li", {},
    make("button", { type: "button", onclick: () => showProject(p) }, make("span", { textContent: p.name }), make("span", { className: "mw", textContent: `${format(p.mw)} MW` })))));
  for (const button of $("groups").children) button.setAttribute("aria-pressed", button.value === id);
  if (map?.getLayer("stalled")) map.setFilter("stalled", id ? ["==", ["get", "group"], id] : null);
}

// Called by app.js once the map has loaded.
function addStalledLayer() {
  const features = STALLED.map((p) => ({ type: "Feature", geometry: { type: "Point", coordinates: p.at }, properties: { id: p.id, group: p.group, mw: p.mw } }));
  map.addSource("stalled", { type: "geojson", data: { type: "FeatureCollection", features } });
  map.addLayer({
    id: "stalled", type: "circle", source: "stalled",
    layout: { "circle-sort-key": ["-", ["get", "mw"]] },
    paint: {
      "circle-radius": ["max", 7, ["*", 0.9, ["sqrt", ["get", "mw"]]]],
      "circle-color": ["match", ["get", "group"], "stuck", css("--nuclear"), "lead", css("--solar"), css("--gas")],
      "circle-opacity": 0.92, "circle-stroke-color": css("--ink"), "circle-stroke-width": 1,
    },
  });
  map.on("click", "stalled", (e) => showProject(STALLED.find((p) => p.id === e.features[0].properties.id)));
  map.on("mouseenter", "stalled", () => { map.getCanvas().style.cursor = "pointer"; });
  map.on("mouseleave", "stalled", () => { map.getCanvas().style.cursor = ""; });
  setGroup(group);
  showLayers();
}

function showLayers() {
  if (!map?.getLayer("stalled")) return;
  map.setLayoutProperty("plants", "visibility", isStalled() ? "none" : "visible");
  map.setLayoutProperty("stalled", "visibility", isStalled() ? "visible" : "none");
}

function showView() {
  const stalled = isStalled();
  for (const element of document.querySelectorAll("[data-view]")) element.hidden = element.dataset.view !== (stalled ? "stalled" : "plants");
  document.body.classList.toggle("stalled", stalled);
  $("panel").hidden = $("project-panel").hidden = true;
  for (const id of ["open-list", "open-projects"]) $(id).setAttribute("aria-expanded", false);
  $("switch").textContent = stalled ? "Plant map" : "Stalled";
  $("switch").href = stalled ? "#plants" : "#stalled";
  document.title = stalled ? "Possible stalled projects | Grid" : "Connecticut power plants | Grid";
  popup?.remove();
  markDot("");
  showLayers();
  frame();
}

function startStalled() {
  $("groups").append(
    make("button", { type: "button", value: "", textContent: `All ${STALLED.length}`, onclick: () => setGroup("") }),
    ...Object.entries(GROUPS).map(([id, name]) => make("button", { type: "button", value: id, onclick: () => setGroup(id) }, dot({ group: id }), name)),
  );
  $("checked").textContent = STALLED_CHECKED;
  $("open-projects").addEventListener("click", () => ($("project-panel").hidden ? listProjects() : closeProjects()));
  $("close-projects").addEventListener("click", closeProjects);
  addEventListener("hashchange", showView);
  setGroup("");
  showView();
}
