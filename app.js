// The home page. Shared helpers are in common.js.
const ALL = FUELS.map((f) => f.id);

const colorKey = (fuel) => {
  const key = make("span", { className: "key" });
  key.style.background = `var(--${fuel})`;
  return key;
};

let plants = [];
let map;
let popup;

// The part of the map that no text or panel covers.
function clearArea() {
  const panelOpen = !$("panel").hidden || !$("project-panel").hidden;
  if (innerWidth <= 800) return { top: 20, right: 20, bottom: $("project-panel").hidden ? 40 : Math.max(40, innerHeight * 0.58 - 260), left: 20 };
  const right = panelOpen && innerWidth >= 1100 ? 470 : 60;
  return { top: 100, right, bottom: 110, left: isStalled() ? 520 : Math.min(460, innerWidth * 0.32) };
}

// 1. One circle per plant: area follows MW, color follows fuel.
async function drawMap() {
  map = new maplibregl.Map({ container: "map", style: await mapStyle(), bounds: viewBounds(), fitBoundsOptions: { padding: clearArea() } });
  map.addControl(new maplibregl.NavigationControl({ showCompass: false }), "bottom-right");
  map.getCanvasContainer().append(make("div", { className: "scrim" })); // fades the map behind the text, not the popups
  popup = new maplibregl.Popup({ maxWidth: "300px" });
  await map.once("style.load");

  const small = innerWidth <= 800;
  const features = plants.filter((p) => p.at).map((p) => ({
    type: "Feature",
    geometry: { type: "Point", coordinates: p.at },
    properties: { plant_id: p.plant_id, fuel: p.fuel, mw: p.mw },
  }));
  map.addSource("plants", { type: "geojson", data: { type: "FeatureCollection", features } });
  map.addLayer({
    id: "plants",
    type: "circle",
    source: "plants",
    layout: { "circle-sort-key": ["-", ["get", "mw"]] }, // small dots on top of big ones
    paint: {
      "circle-radius": ["max", small ? 3 : 4, ["*", small ? 0.45 : 0.72, ["sqrt", ["get", "mw"]]]],
      "circle-color": ["match", ["get", "fuel"], ...ALL.flatMap((id) => [id, css(`--${id}`)]), css("--other")],
      "circle-opacity": 0.92,
      "circle-stroke-color": css("--dot-ring"),
      "circle-stroke-width": 1,
    },
  });
  map.on("click", "plants", (e) => showPlant(plants.find((p) => p.plant_id === e.features[0].properties.plant_id)));
  map.on("mouseenter", "plants", () => { map.getCanvas().style.cursor = "pointer"; });
  map.on("mouseleave", "plants", () => { map.getCanvas().style.cursor = ""; });
  addStalledLayer();
}

function showPlant(p) {
  if (!popup) return; // the map is still loading
  popup.setLngLat(p.at).setDOMContent(make("div", {},
    make("b", { textContent: p.name }),
    make("strong", { textContent: `${format(p.mw, 1)} MW` }),
    make("span", { textContent: `${p.technology}, ${p.county} County` }),
    make("span", { textContent: `Owner: ${p.owner}` }),
    ...(hasTimeline(p.first_year) ? [make("a", { href: `sites.html?plant=${p.plant_id}`, textContent: "See site timeline" })] : []),
  )).addTo(map);
}

// From a list, also move the map so the plant is in the clear area.
function goToPlant(p) {
  if (innerWidth < 1100) toggleList(false);
  showPlant(p);
  const { top, right, bottom, left } = clearArea();
  map?.easeTo({ center: p.at, zoom: Math.max(map.getZoom(), 9), offset: [(left - right) / 2, (top - bottom) / 2] });
}

// 2. Everything on the page follows one choice: which fuels to show.
function setFuels(chosen) {
  const list = plants.filter((p) => chosen.includes(p.fuel));
  const share = (part) => `${format((totalMw(part) / totalMw(plants)) * 100, 1)}%`;
  const count = `${list.length} ${list.length === 1 ? "plant" : "plants"}`;

  $("big").replaceChildren(format(totalMw(list)), make("span", { textContent: "MW" }));
  if (list.length === 0) $("line").textContent = "No fuel selected.";
  else if (chosen.length === ALL.length) $("line").textContent = `${count}. The ten largest hold ${share(list.slice(0, 10))}.`;
  else $("line").textContent = `${count}. ${share(list)} of the state's capacity.`;

  $("five").replaceChildren(...list.filter((p) => p.at).slice(0, 5).map((p) => make("li", {},
    make("button", { type: "button", onclick: () => goToPlant(p) },
      make("span", { textContent: p.name }),
      make("span", { className: "mw", textContent: `${format(p.mw, 1)} MW` })))));

  $("rows").replaceChildren(...list.map((p) => make("tr", {},
    make("td", {}, ...(p.at
      ? [make("button", { type: "button", textContent: p.name, onclick: () => goToPlant(p) })]
      : [p.name, make("small", { textContent: "Not mapped: location unknown" })])),
    make("td", {}, colorKey(p.fuel), FUELS.find((f) => f.id === p.fuel).name),
    make("td", { textContent: format(p.mw, 1) }))));

  for (const button of $("pick").children) {
    const on = button.value === "all" ? chosen.length === ALL.length : chosen.length < ALL.length && chosen.includes(button.value);
    button.setAttribute("aria-pressed", on);
  }
  for (const box of $("checks").querySelectorAll("input")) box.checked = chosen.includes(box.value);
  popup?.remove();
  if (map?.getLayer("plants")) map.setFilter("plants", ["in", ["get", "fuel"], ["literal", chosen]]);
}

const checkedFuels = () => [...$("checks").querySelectorAll("input:checked")].map((box) => box.value);

function drawControls() {
  $("pick").append(
    make("button", { type: "button", value: "all", textContent: "All fuels", onclick: () => setFuels(ALL) }),
    ...FUELS.map((f) => make("button", { type: "button", value: f.id, onclick: () => setFuels([f.id]) }, colorKey(f.id), f.name)),
  );
  $("checks").append(...FUELS.map((f) => make("label", {},
    make("input", { type: "checkbox", value: f.id }), colorKey(f.id), f.name,
    make("span", { className: "count", textContent: plants.filter((p) => p.fuel === f.id).length }))));
  $("checks").addEventListener("change", () => setFuels(checkedFuels()));
  $("mapped").textContent = `${plants.filter((p) => p.at).length} of ${plants.length} plants mapped.`;
}

// 3. The header buttons.
function toggleList(open) {
  if (open === !$("panel").hidden) return;
  $("panel").hidden = !open;
  $("open-list").setAttribute("aria-expanded", open);
  $(open ? "close-list" : "open-list").focus();
  if (innerWidth >= 1100) map?.fitBounds(CONNECTICUT, { padding: clearArea() }); // the clear area changed size
}
$("open-list").addEventListener("click", () => toggleList(true));
$("close-list").addEventListener("click", () => toggleList(false));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") { toggleList(false); closeProjects(); } });

// 4. Start: get the plants from our own server, fill the page, then draw the map.
async function start() {
  startStalled();
  // Browsers keep this answer for a day. Raise v when plants.js changes what it sends.
  const response = await fetch("/api/plants?v=3");
  if (!response.ok) throw new Error(`/api/plants answered ${response.status}`);
  const { features } = await response.json();
  plants = features.map(({ geometry, properties }) => ({
    ...properties,
    at: geometry?.coordinates,
    fuel: FUELS.find((f) => f.match.test(properties.technology)).id,
  }));
  drawControls();
  setFuels(ALL);
  await drawMap();
  setFuels(checkedFuels()); // in case someone picked a fuel while the map was loading
}

start().catch((error) => {
  console.error(error);
  if (plants.length === 0) $("line").textContent = "The plants could not be loaded. Try again in a few minutes.";
});
