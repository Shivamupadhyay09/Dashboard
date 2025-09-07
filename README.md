# Dashboard Starter (React)

This project is a starter React dashboard that matches the requested layout:
-  + Top Navbar
- Dashboard page with widget cards laid out in a grid
- Donut / pie and bar charts (using **recharts**)
- Dynamic widget JSON, add/remove widgets per category
- Local store using **zustand**
- Widget search across categories

## How to run locally

1. Make sure you have Node.js (v16+) and npm installed.
2. Extract the zip and open terminal in the project folder.
3. Run:
   ```bash
   npm install
   npm start
   ```
4. The app will open at http://localhost:3000

## Notes
- This is a source-only scaffold (no `node_modules` included). Install dependencies with `npm install`.
- Files to look at:
  - `src/store.js` — zustand store and initial JSON structure
  - `src/pages/Dashboard.jsx` — main grid and example widgets
