// Shared by the two pages: fuel groups, small helpers, the background map and the theme button.

// Six fuel groups. The first pattern that matches a plant's technology wins.
// Each id is also the name of its color in style.css, such as --solar.
const FUELS = [
  { id: "solar", name: "Solar", match: /solar/i },
  { id: "gas", name: "Natural gas", match: /natural gas/i },
  { id: "oil", name: "Oil", match: /petroleum/i },
  { id: "hydro", name: "Hydro", match: /hydro/i },
  { id: "nuclear", name: "Nuclear", match: /nuclear/i },
  { id: "other", name: "Other", match: /./ },
];
// Plants with a generator this old get a site timeline. Counted from the year of the EIA file.
const DATA_YEAR = 2026;
const hasTimeline = (firstYear) => firstYear <= DATA_YEAR - 50;
const CONNECTICUT = [[-73.75, 40.97], [-71.75, 42.06]];

const $ = (id) => document.getElementById(id);
const css = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
const format = (n, digits = 0) => n.toLocaleString("en-US", { maximumFractionDigits: digits });
const totalMw = (list) => list.reduce((total, p) => total + p.mw, 0);
const make = (tag, props = {}, ...children) => {
  const element = Object.assign(document.createElement(tag), props);
  element.append(...children);
  return element;
};

// The background map: OpenFreeMap (free, no key), recolored with Grid's colors.
async function mapStyle({ closeUp = false } = {}) {
  const background = { id: "background", type: "background", paint: { "background-color": css("--map-land") } };
  let style;
  try {
    const response = await fetch("https://tiles.openfreemap.org/styles/positron");
    if (!response.ok) throw new Error(`OpenFreeMap answered ${response.status}`);
    style = await response.json();
  } catch (error) {
    console.error(error);
    return { version: 8, sources: {}, layers: [background] }; // no background map, but the dots still work
  }
  // Close up, buildings and small roads help. On the whole state they are clutter.
  const unwanted = closeUp
    ? /shield|airport|aeroway|residential|label_country/
    : /shield|highway-name|airport|aeroway|railway|building|residential|label_other|label_village|label_country|path|minor/;
  style.layers = style.layers.filter((layer) => !unwanted.test(layer.id));
  for (const layer of style.layers) {
    layer.paint ??= {};
    if (layer.type === "background") Object.assign(layer, background);
    else if (layer.id === "water") layer.paint["fill-color"] = css("--map-water");
    else if (layer.type === "fill") layer.paint["fill-color"] = css("--map-wood");
    else if (layer.id === "waterway") layer.paint["line-color"] = css("--map-water");
    else if (layer["source-layer"] === "boundary") Object.assign(layer.paint, { "line-color": css("--map-border"), "line-dasharray": [1] });
    else if (layer.type === "line") layer.paint["line-color"] = css("--map-road");
    else if (layer.type === "symbol") Object.assign(layer.paint, { "text-color": css("--map-text"), "text-halo-color": css("--map-land") });
  }
  return style;
}

// The theme button.
const dark = document.documentElement.dataset.theme === "dark";
$("theme").textContent = dark ? "Light mode" : "Dark mode";
$("theme").addEventListener("click", () => {
  localStorage.setItem("grid-ohio-theme", dark ? "light" : "dark");
  location.reload(); // redraws the map in the other colors
});
