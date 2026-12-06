# MET Norway Weather

Weather forecasts for anywhere on Earth from the Norwegian Meteorological Institute: temperature, rain, wind and conditions, hour by hour.

- **Category:** travel
- **Website:** https://api.met.no/weatherapi/locationforecast/2.0/documentation
- **API:** https://api.met.no
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Weather forecast for a location

`travel.met_norway_weather_forecast.get` · `GET /weatherapi/locationforecast/2.0/compact` · passed 3/3 live tests, ~787 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `lat` | yes | number | `38.72` |
| `lon` | yes | number | `-9.14` |

Example:

```json
{
  "action": "travel.met_norway_weather_forecast.get",
  "inputs": {
    "lat": 38.72,
    "lon": -9.14
  }
}
```

## Site map

Crawled 3 page(s) on https://api.met.no.

