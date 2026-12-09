# USGS Earthquakes

Recent earthquakes worldwide from the US Geological Survey: find quakes near any place, or see the biggest ones this week.

- **Category:** science
- **Website:** https://earthquake.usgs.gov/fdsnws/event/1/
- **API:** https://earthquake.usgs.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Significant earthquakes worldwide in the past week

`science.usgs_earthquakes_earthquakes.get` · `GET /earthquakes/feed/v1.0/summary/significant_week.geojson` · passed 3/3 live tests, ~668 ms

Example:

```json
{
  "action": "science.usgs_earthquakes_earthquakes.get",
  "inputs": {}
}
```

### Magnitude 4.5+ earthquakes worldwide in the past day

`science.usgs_earthquakes_earthquakes2.get` · `GET /earthquakes/feed/v1.0/summary/4.5_day.geojson` · passed 3/3 live tests, ~114 ms

Example:

```json
{
  "action": "science.usgs_earthquakes_earthquakes2.get",
  "inputs": {}
}
```

## Site map

Crawled 3 page(s) on https://earthquake.usgs.gov.
Forms found: 4 (4 search).

## Not used

- `/fdsnws/event/1/query`: failed live test: HTTP 400

