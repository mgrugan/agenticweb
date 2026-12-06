# Bright Sky

German weather service (DWD) data made easy: current conditions and official weather warnings for any place in Germany.

- **Category:** travel
- **Website:** https://brightsky.dev/docs/
- **API:** https://api.brightsky.dev
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Current weather near a location

`travel.bright_sky_germany_w_weather.get` · `GET /current_weather` · passed 3/3 live tests, ~140 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `lat` | yes | number | `52.52` |
| `lon` | yes | number | `13.4` |

Example:

```json
{
  "action": "travel.bright_sky_germany_w_weather.get",
  "inputs": {
    "lat": 52.52,
    "lon": 13.4
  }
}
```

### Official DWD weather warnings for a location

`travel.bright_sky_germany_w_alerts.list` · `GET /alerts` · passed 3/3 live tests, ~131 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `lat` | yes | number | `52.52` |
| `lon` | yes | number | `13.4` |

Example:

```json
{
  "action": "travel.bright_sky_germany_w_alerts.list",
  "inputs": {
    "lat": 52.52,
    "lon": 13.4
  }
}
```

## Site map

Crawled 1 page(s) on https://brightsky.dev.

