# GeoNet New Zealand

New Zealand earthquakes and volcano alert levels from GeoNet.

- **Category:** science
- **Website:** https://api.geonet.org.nz
- **API:** https://api.geonet.org.nz
- **robots.txt:** 4 rules apply
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### Current volcanic alert level for each NZ volcano

`science.geonet_nz_hazards_volcanoes.get` · `GET /volcano/val` · passed 3/3 live tests, ~1450 ms

Example:

```json
{
  "action": "science.geonet_nz_hazards_volcanoes.get",
  "inputs": {}
}
```

### Recent NZ earthquakes felt at or above an intensity

`science.geonet_nz_hazards_earthquakes.get` · `GET /quake` · passed 3/3 live tests, ~1113 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `MMI` | yes | integer | `3` |

Example:

```json
{
  "action": "science.geonet_nz_hazards_earthquakes.get",
  "inputs": {
    "MMI": 3
  }
}
```

## Site map

Crawled 3 page(s) on https://api.geonet.org.nz.

