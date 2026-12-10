# Safar

Safar is a static travel discovery website for exploring destinations, places,
food, stays, itineraries, and local recommendations.

## Run locally

```powershell
python -m http.server 8080 --bind 127.0.0.1
```

Open `http://127.0.0.1:8080/`.

## Project structure

- `index.html` - Page markup and destination screens
- `styles.css` - Responsive application styles
- `app.js` - Navigation, filtering, search, planning, and local browser storage

## Image sources

Travel photographs are stored locally under `assets/`. Place-specific temple
photos are sourced from Wikimedia Commons; the Surkanda Devi photo is loaded
from its Commons thumbnail. Hotel and trek photos are representative
photographs from Unsplash and are not presented as photos of a specific
property or trail.
