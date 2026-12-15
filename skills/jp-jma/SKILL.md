# Japan Meteorological Agency

Recent earthquakes felt in Japan and the official weather outlook for Japanese prefectures.

- **Category:** weather
- **Website:** https://www.jma.go.jp/jma/indexe.html
- **API:** https://www.jma.go.jp
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### Recent earthquakes in Japan with magnitude and intensity

`weather.jp_jma_earthquakes.get` · `GET /bosai/quake/data/list.json` · passed 3/3 live tests, ~108 ms

Example:

```json
{
  "action": "weather.jp_jma_earthquakes.get",
  "inputs": {}
}
```

### Weather outlook for a prefecture (in Japanese)

`weather.jp_jma_weather.get` · `GET /bosai/forecast/data/overview_forecast/{areaFile}` · passed 3/3 live tests, ~325 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `areaFile` | yes | string | `"130000.json"` |

Example:

```json
{
  "action": "weather.jp_jma_weather.get",
  "inputs": {
    "areaFile": "130000.json"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.jma.go.jp.
Forms found: 6 (3 search).

