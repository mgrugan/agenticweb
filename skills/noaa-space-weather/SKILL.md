# NOAA Space Weather

Space weather from NOAA's Space Weather Prediction Center: the geomagnetic Kp index and forecast (a guide to whether auroras will be visible) and current storm levels.

- **Category:** science
- **Website:** https://www.swpc.noaa.gov
- **API:** https://services.swpc.noaa.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Kp index observed and forecast for the next 3 days (aurora outlook)

`science.noaa_space_weather_aurora.get` · `GET /products/noaa-planetary-k-index-forecast.json` · passed 3/3 live tests, ~142 ms

Example:

```json
{
  "action": "science.noaa_space_weather_aurora.get",
  "inputs": {}
}
```

### Current and predicted radio blackout, solar radiation and geomagnetic storm l…

`science.noaa_space_weather_storms.get` · `GET /products/noaa-scales.json` · passed 3/3 live tests, ~225 ms

Current and predicted radio blackout, solar radiation and geomagnetic storm levels

Example:

```json
{
  "action": "science.noaa_space_weather_storms.get",
  "inputs": {}
}
```

### Observed Kp index for the past week

`science.noaa_space_weather_aurora2.get` · `GET /products/noaa-planetary-k-index.json` · passed 3/3 live tests, ~104 ms

Example:

```json
{
  "action": "science.noaa_space_weather_aurora2.get",
  "inputs": {}
}
```

## Site map

Crawled 0 page(s) on https://www.swpc.noaa.gov.

