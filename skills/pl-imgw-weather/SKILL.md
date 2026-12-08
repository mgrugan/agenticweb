# IMGW Public Weather Data (Poland)

Get the latest weather observation from a Polish weather station.

- **Category:** weather
- **Website:** https://danepubliczne.imgw.pl/apiinfo
- **API:** https://danepubliczne.imgw.pl
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest observation for a station

`weather.pl_imgw_weather_poland.get` · `GET /api/data/synop/station/{station}` · passed 3/3 live tests, ~1480 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `station` | yes | string | `"warszawa"` |

Example:

```json
{
  "action": "weather.pl_imgw_weather_poland.get",
  "inputs": {
    "station": "warszawa"
  }
}
```

## Site map

Crawled 3 page(s) on https://danepubliczne.imgw.pl.

