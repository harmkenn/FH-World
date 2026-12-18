# FH-World

An around-the-world route planner built with React, TypeScript, and Vite. It uses the major-city catalogue and route selection logic in `src/data/worldCities.ts`, renders a Natural Earth world map with `d3-geo` and `world-atlas`, and exports a one-page PDF directly in the browser with `jspdf`.

## Run the app

```powershell
npm install
npm run dev
```

Open the local URL printed by Vite. Select a starting city and a leg count to view the route and its ordered stops. The leg count includes the final return leg to the starting city. Use **Download route as PDF** to export the map and stop list together with the Family History Activities list on one page.

## Production build

```powershell
npm run build
npm run preview
```
