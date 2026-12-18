import {
  geoGraticule10,
  geoNaturalEarth1,
  geoPath,
  type GeoPermissibleObjects,
  type GeoProjection,
} from "d3-geo";
import { feature } from "topojson-client";
import type { GeometryCollection, Topology } from "topojson-specification";
import worldAtlas from "world-atlas/countries-110m.json";
import type { City } from "../data/worldCities";

export const MAP_COLORS = {
  ocean: "#eaf4f8",
  land: "#e8ede9",
  countryBorder: "#cbd5e1",
  graticule: "#dbe4e8",
  routeLine: "#0f766e",
  stopMarker: "#ea580c",
  stopLabel: "#1e293b",
} as const;

interface WorldTopology extends Topology {
  objects: {
    countries: GeometryCollection;
  };
}

export const COUNTRIES_FEATURE = feature(
  worldAtlas as unknown as WorldTopology,
  (worldAtlas as unknown as WorldTopology).objects.countries
);

export const SPHERE_OBJECT: GeoPermissibleObjects = { type: "Sphere" };
export const GRATICULE_OBJECT: GeoPermissibleObjects = geoGraticule10();

export function createNaturalEarthProjection(
  width: number,
  height: number,
  padding = 10
): GeoProjection {
  return geoNaturalEarth1().fitExtent(
    [
      [padding, padding],
      [width - padding, height - padding],
    ],
    SPHERE_OBJECT
  );
}

export function buildRouteGeoJson(route: readonly City[]): GeoPermissibleObjects {
  const coordinates: [number, number][][] = [];
  for (let i = 0; i < route.length - 1; i += 1) {
    coordinates.push([
      [route[i].longitude, route[i].latitude],
      [route[i + 1].longitude, route[i + 1].latitude],
    ]);
  }
  return {
    type: "MultiLineString",
    coordinates,
  };
}

export function renderRouteMapToPngDataUrl(
  route: readonly City[],
  width = 1400,
  height = 800
): string {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Canvas 2D context is unavailable.");
  }

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);

  const projection = createNaturalEarthProjection(width, height, 18);
  const path = geoPath(projection, ctx);

  // Ocean sphere
  ctx.beginPath();
  path(SPHERE_OBJECT);
  ctx.fillStyle = MAP_COLORS.ocean;
  ctx.fill();

  // Graticule grid
  ctx.beginPath();
  path(GRATICULE_OBJECT);
  ctx.strokeStyle = MAP_COLORS.graticule;
  ctx.lineWidth = 1;
  ctx.stroke();

  // Countries
  ctx.beginPath();
  path(COUNTRIES_FEATURE);
  ctx.fillStyle = MAP_COLORS.land;
  ctx.fill();
  ctx.strokeStyle = MAP_COLORS.countryBorder;
  ctx.lineWidth = 1;
  ctx.stroke();

  // Sphere outline
  ctx.beginPath();
  path(SPHERE_OBJECT);
  ctx.strokeStyle = MAP_COLORS.countryBorder;
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Route lines
  ctx.beginPath();
  path(buildRouteGeoJson(route));
  ctx.strokeStyle = MAP_COLORS.routeLine;
  ctx.lineWidth = 2.8;
  ctx.lineCap = "round";
  ctx.stroke();

  // Stops (excluding duplicate final return city)
  const stops = route.slice(0, -1);
  ctx.font = "600 18px Arial, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "bottom";

  stops.forEach((stop, index) => {
    const projected = projection([stop.longitude, stop.latitude]);
    if (!projected) {
      return;
    }
    const [x, y] = projected;

    ctx.beginPath();
    ctx.arc(x, y, 7, 0, Math.PI * 2);
    ctx.fillStyle = MAP_COLORS.stopMarker;
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 1.8;
    ctx.stroke();

    const label = String(index + 1);
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = "rgba(255, 255, 255, 0.85)";
    ctx.strokeText(label, x, y - 10);
    ctx.fillStyle = MAP_COLORS.stopLabel;
    ctx.fillText(label, x, y - 10);
  });

  return canvas.toDataURL("image/png");
}
