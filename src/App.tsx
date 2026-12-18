import { useMemo, useState } from "react";
import { AppQrCode } from "./components/AppQrCode";
import { CitySelect } from "./components/CitySelect";
import { RouteMap } from "./components/RouteMap";
import { FAMILY_HISTORY_ACTIVITIES } from "./data/familyHistoryActivities";
import {
  buildRoute,
  formatStops,
  MAX_LEGS,
  MIN_LEGS,
  routeDistanceKm,
  SORTED_CITIES,
} from "./data/worldCities";

const LEG_MARKS: number[] = [];
for (let count = MIN_LEGS; count <= MAX_LEGS; count += 2) {
  LEG_MARKS.push(count);
}

export function App() {
  const [startCity, setStartCity] = useState<string>("London");
  const [legCount, setLegCount] = useState<number>(8);
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [downloadError, setDownloadError] = useState<string>("");

  const route = useMemo(
    () => buildRoute(startCity, legCount),
    [startCity, legCount]
  );

  const stopsText = useMemo(() => formatStops(route), [route]);
  const totalDistanceLabel = useMemo(
    () => Math.round(routeDistanceKm(route)).toLocaleString("en-US"),
    [route]
  );

  async function handleDownloadPdf() {
    setDownloadError("");
    setIsExporting(true);
    try {
      const { downloadRoutePdf } = await import("./utils/exportRoutePdf");
      await downloadRoutePdf(route);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      setDownloadError(`Could not create the PDF: ${message}`);
    } finally {
      setIsExporting(false);
    }
  }

  return (
    <main className="app-main">
      <header className="app-header">
        <div className="app-header-text">
          <h1>Around-the-world route planner</h1>
          <p>
            Choose a starting city and the number of route legs. Stops are
            selected from major cities at evenly spaced longitudes.
          </p>
        </div>
        <AppQrCode />
      </header>

      <div className="controls-grid">
        <label htmlFor="start-city">Starting location</label>
        <CitySelect
          id="start-city"
          cities={SORTED_CITIES}
          value={startCity}
          onChange={setStartCity}
        />

        <div className="slider-header">
          <label htmlFor="leg-count">
            Route legs (including the return leg)
          </label>
          <span className="slider-value-badge" aria-live="polite">
            {legCount} legs
          </span>
        </div>
        <div className="leg-slider-wrapper">
          <input
            id="leg-count"
            type="range"
            className="leg-slider"
            min={MIN_LEGS}
            max={MAX_LEGS}
            step={1}
            value={legCount}
            onChange={(event) => setLegCount(Number(event.target.value))}
          />
          <div className="leg-slider-marks" aria-hidden="true">
            {LEG_MARKS.map((mark) => (
              <span key={mark}>{mark}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="route-layout">
        <RouteMap route={route} />
        <section className="stop-list-panel">
          <h2>Stops</h2>
          <p className="route-distance-summary">
            Total distance: {totalDistanceLabel} km
          </p>
          <pre id="stop-list" className="stop-list-pre">
            {stopsText}
          </pre>
        </section>
      </div>

      <div className="download-actions">
        <button
          id="download-button"
          type="button"
          className="download-button"
          disabled={isExporting}
          onClick={handleDownloadPdf}
        >
          {isExporting ? "Generating PDF..." : "Download route as PDF"}
        </button>
        {downloadError && (
          <div id="download-error" role="alert" className="download-error">
            {downloadError}
          </div>
        )}
      </div>

      <section className="activities-section">
        <h2>Family history activities</h2>
        <div className="activity-grid">
          {FAMILY_HISTORY_ACTIVITIES.map((section) => (
            <section key={section.title} className="activity-card">
              <h3>{section.title}</h3>
              <ul>
                {section.activities.map((activity) => (
                  <li key={activity}>{activity}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </section>
    </main>
  );
}

export default App;
