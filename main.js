import { createMap, addGeoJSON, fitMap } from "https://cdn.jsdelivr.net/gh/crootjs/lib@0.0.16/map.js";

const mapId = "map";
const geojsonUrl = "./data/714240010_DzakwanArya.geojson";

const styles = {
  roads: { stroke: "#2785ca", strokeWidth: 3, strokeOpacity: 0.95, fill: "#2785ca", fillOpacity: 0.9 },
  buildings: { stroke: "#d98c31", strokeWidth: 2, strokeOpacity: 1, fill: "#f2b85e", fillOpacity: 0.45 },
  points: { stroke: "#ffffff", strokeWidth: 2, fill: "#159b86", radius: 7, fillOpacity: 1 }
};

const toggles = {
  roads: document.getElementById("toggle-roads"),
  buildings: document.getElementById("toggle-buildings"),
  points: document.getElementById("toggle-points")
};

const counts = {
  roads: document.getElementById("road-count"),
  buildings: document.getElementById("building-count"),
  points: document.getElementById("point-count")
};

const layers = {};
const removeLayer = {};

createMap(mapId, {
  center: [107.5754, -6.8738],
  zoom: 16,
  minZoom: 3,
  maxZoom: 20,
  zoomControl: true,
  scrollZoom: true
});

function popupContent(feature) {
  const props = feature.properties || {};
  return Object.entries(props)
    .map(([key, value]) => `${key}: ${value}`)
    .join("\n");
}

function renderLayer(key) {
  if (!layers[key] || removeLayer[key]) return;
  removeLayer[key] = addGeoJSON(mapId, layers[key], {
    style: styles[key],
    popup: popupContent
  });
}

function hideLayer(key) {
  if (removeLayer[key]) {
    removeLayer[key]();
    delete removeLayer[key];
  }
}

function updateLayer(key) {
  if (toggles[key].checked) renderLayer(key);
  else hideLayer(key);
}

async function init() {
  try {
    const response = await fetch(geojsonUrl);
    if (!response.ok) throw new Error(`GeoJSON tidak ditemukan (${response.status})`);
    const source = await response.json();

    if (source.type !== "FeatureCollection" || !Array.isArray(source.features)) {
      throw new Error("Struktur GeoJSON bukan FeatureCollection yang valid.");
    }

    const byType = {
      roads: source.features.filter(f => ["LineString", "MultiLineString"].includes(f.geometry?.type)),
      buildings: source.features.filter(f => ["Polygon", "MultiPolygon"].includes(f.geometry?.type)),
      points: source.features.filter(f => ["Point", "MultiPoint"].includes(f.geometry?.type))
    };

    for (const key of Object.keys(byType)) {
      layers[key] = { type: "FeatureCollection", features: byType[key] };
      counts[key].textContent = byType[key].length;
    }

    ["buildings", "roads", "points"].forEach(updateLayer);
    fitMap(mapId, source, 45);
  } catch (error) {
    console.error(error);
    const warning = document.createElement("div");
    warning.className = "error";
    warning.textContent = `Gagal memuat peta: ${error.message}. Pastikan file GeoJSON berada di folder data.`;
    document.querySelector(".map-card").prepend(warning);
  }
}

Object.entries(toggles).forEach(([key, input]) => {
  input.addEventListener("change", () => updateLayer(key));
});

document.getElementById("fit-button").addEventListener("click", () => {
  const visible = Object.entries(layers)
    .filter(([key]) => toggles[key].checked)
    .flatMap(([, collection]) => collection.features);
  if (visible.length) fitMap(mapId, { type: "FeatureCollection", features: visible }, 45);
});

init();
