import { geoPath } from "d3-geo";
import { useMemo, useState } from "react";
import type { City } from "../data/worldCities";
import {
  buildRouteGeoJson,
  COUNTRIES_FEATURE,
  createNaturalEarthProjection,
  GRATICULE_OBJECT,
  MAP_COLORS,
  SPHERE_OBJECT,
} from "../utils/mapProjection";

interface RouteMapProps {
  route: readonly City[];
}

const SVG_WIDTH = 960;
const SVG_HEIGHT = 500;

export function RouteMap({ route }: RouteMapProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const {
    projection,
    spherePath,
    graticulePath,
    countriesPath,
  } = useMemo(() => {
    const proj = createNaturalEarthProjection(SVG_WIDTH, SVG_HEIGHT, 10);
    const generator = geoPath(proj);
    return {
      projection: proj,
      spherePath: generator(SPHERE_OBJECT) ?? "",
      graticulePath: generator(GRATICULE_OBJECT) ?? "",
      countriesPath: generator(COUNTRIES_FEATURE) ?? "",
    };
  }, []);

  const routePath = useMemo(() => {
    const generator = geoPath(projection);
    return generator(buildRouteGeoJson(route)) ?? "";
  }, [projection, route]);

  const stopPoints = useMemo(() => {
    return route.slice(0, -1).map((city, index) => {
      const coords = projection([city.longitude, city.latitude]);
      return {
        city,
        index: index + 1,
        x: coords ? coords[0] : 0,
        y: coords ? coords[1] : 0,
      };
    });
  }, [projection, route]);

  const hoveredStop =
    hoveredIndex !== null ? stopPoints[hoveredIndex] ?? null : null;

  return (
    <div className="route-map-container">
      <svg
        viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
        className="route-map-svg"
        role="img"
        aria-label="World map showing the around-the-world route"
      >
        <path
          d={spherePath}
          fill={MAP_COLORS.ocean}
          stroke={MAP_COLORS.countryBorder}
          strokeWidth={0.8}
        />
        <path
          d={graticulePath}
          fill="none"
          stroke={MAP_COLORS.graticule}
          strokeWidth={0.6}
        />
        <path
          d={countriesPath}
          fill={MAP_COLORS.land}
          stroke={MAP_COLORS.countryBorder}
          strokeWidth={0.6}
        />
        <path
          d={routePath}
          fill="none"
          stroke={MAP_COLORS.routeLine}
          strokeWidth={2}
          strokeLinecap="round"
        />

        {stopPoints.map((stop, idx) => (
          <g
            key={`${stop.city.name}-${stop.index}`}
            className="route-stop-group"
            tabIndex={0}
            aria-label={`Stop ${stop.index}: ${stop.city.label}`}
            onMouseEnter={() => setHoveredIndex(idx)}
            onMouseLeave={() => setHoveredIndex(null)}
            onFocus={() => setHoveredIndex(idx)}
            onBlur={() => setHoveredIndex(null)}
          >
            <title>{stop.city.label}</title>
            <circle
              cx={stop.x}
              cy={stop.y}
              r={hoveredIndex === idx ? 6.5 : 4.8}
              fill={MAP_COLORS.stopMarker}
              stroke="#ffffff"
              strokeWidth={1.2}
            />
            <text
              x={stop.x}
              y={stop.y - 8}
              textAnchor="middle"
              className="route-stop-number"
            >
              {stop.index}
            </text>
          </g>
        ))}

        {hoveredStop && (
          <g
            className="route-map-tooltip"
            pointerEvents="none"
            transform={`translate(${Math.min(
              Math.max(hoveredStop.x, 110),
              SVG_WIDTH - 110
            )}, ${hoveredStop.y > 60 ? hoveredStop.y - 26 : hoveredStop.y + 34})`}
          >
            <rect
              x={-Math.max(hoveredStop.city.label.length * 3.8 + 14, 56)}
              y={-18}
              width={Math.max(hoveredStop.city.label.length * 7.6 + 28, 112)}
              height={24}
              rx={4}
              fill="#0f172a"
              fillOpacity={0.92}
            />
            <text
              x={0}
              y={-2}
              textAnchor="middle"
              fill="#ffffff"
              fontSize={12}
              fontFamily="Arial, sans-serif"
            >
              {hoveredStop.city.label}
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}
