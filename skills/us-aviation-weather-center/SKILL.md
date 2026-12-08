# Aviation Weather Center Data

Get current airport weather observations (METAR), forecasts (TAF) and airport details for US and world airports.

- **Category:** weather
- **Website:** https://aviationweather.gov/data/api/
- **API:** https://aviationweather.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest weather observation for airports

`weather.us_aviation_weather_metar.get` · `GET /api/data/metar` · passed 3/3 live tests, ~23 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `ids` | yes | string | `"KJFK"` |
| `format` | yes | string | `"json"` |

Example:

```json
{
  "action": "weather.us_aviation_weather_metar.get",
  "inputs": {
    "ids": "KJFK",
    "format": "json"
  }
}
```

### Terminal forecast for airports

`weather.us_aviation_weather_taf.get` · `GET /api/data/taf` · passed 3/3 live tests, ~331 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `ids` | yes | string | `"KJFK"` |
| `format` | yes | string | `"json"` |

Example:

```json
{
  "action": "weather.us_aviation_weather_taf.get",
  "inputs": {
    "ids": "KJFK",
    "format": "json"
  }
}
```

### Airport details (location, runways, frequencies)

`weather.us_aviation_weather_airports.get` · `GET /api/data/airport` · passed 3/3 live tests, ~2011 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `ids` | yes | string | `"KJFK"` |
| `format` | yes | string | `"json"` |

Example:

```json
{
  "action": "weather.us_aviation_weather_airports.get",
  "inputs": {
    "ids": "KJFK",
    "format": "json"
  }
}
```

## Site map

Crawled 1 page(s) on https://aviationweather.gov.
Forms found: 2 (0 search).

