# PASDA Pennsylvania Spatial Data (Penn State)

Query Pennsylvania open geographic data hosted by Penn State, such as Philadelphia library locations.

- **Category:** places
- **Website:** https://www.pasda.psu.edu/
- **API:** https://mapservices.pasda.psu.edu
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Philadelphia library locations

`places.us_pasda_pennsylvani_pennsylvania.get` · `GET /server/rest/services/pasda/CityPhilly/MapServer/12/query` · passed 3/3 live tests, ~101 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"1=1"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | boolean | `false` |
| `resultRecordCount` | yes | integer | `3` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "places.us_pasda_pennsylvani_pennsylvania.get",
  "inputs": {
    "where": "1=1",
    "outFields": "*",
    "returnGeometry": false,
    "resultRecordCount": 3,
    "f": "json"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.pasda.psu.edu.
Forms found: 2 (1 search).

