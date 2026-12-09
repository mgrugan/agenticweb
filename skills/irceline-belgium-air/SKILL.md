# IRCEL-CELINE Belgian Air Quality

Belgian air quality measurement network: list monitoring stations with coordinates and the pollutants measured.

- **Category:** science
- **Website:** https://www.irceline.be/en/documentation/open-data
- **API:** https://geo.irceline.be
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### List Belgian air quality stations

`science.irceline_belgium_air_air_quality.list` · `GET /sos/api/v1/stations` · passed 3/3 live tests, ~316 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "science.irceline_belgium_air_air_quality.list",
  "inputs": {
    "limit": 10
  }
}
```

### List measured pollutants

`science.irceline_belgium_air_air_quality.get` · `GET /sos/api/v1/phenomena` · passed 3/3 live tests, ~310 ms

Example:

```json
{
  "action": "science.irceline_belgium_air_air_quality.get",
  "inputs": {}
}
```

## Site map

Crawled 3 page(s) on https://www.irceline.be.
Forms found: 6 (0 search).

