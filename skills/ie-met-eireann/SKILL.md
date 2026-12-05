# Met Eireann Observations (Ireland)

Today's hourly weather observations at Irish weather stations: temperature, wind, humidity, rainfall and pressure.

- **Category:** weather
- **Website:** https://data.gov.ie/organization/meteireann
- **API:** https://prodapi.metweb.ie
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Today's hourly observations at a station

`weather.ie_met_eireann_weather.get` · `GET /observations/{station}/today` · passed 3/3 live tests, ~129 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `station` | yes | string | `"dublin"` |

Example:

```json
{
  "action": "weather.ie_met_eireann_weather.get",
  "inputs": {
    "station": "dublin"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.gov.ie.

