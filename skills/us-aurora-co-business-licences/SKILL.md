# Aurora, Colorado Business and Liquor Licences

City of Aurora licensed businesses and liquor licences: business name, owner, address, NAICS industry and licence dates.

- **Category:** government
- **Website:** https://data-auroraco.opendata.arcgis.com/
- **API:** https://ags.auroragov.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find licensed businesses

`government.us_aurora_business_l_licences.get` · `GET /aurora/rest/services/OpenData/MapServer/77/query` · passed 3/3 live tests, ~215 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"License_Number='S20013499-0001-LHR'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_aurora_business_l_licences.get",
  "inputs": {
    "where": "License_Number='S20013499-0001-LHR'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Find liquor licences

`government.us_aurora_business_l_licences2.get` · `GET /aurora/rest/services/OpenData/MapServer/34/query` · passed 3/3 live tests, ~135 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"License_Number='S20013499-0001-LHR'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_aurora_business_l_licences2.get",
  "inputs": {
    "where": "License_Number='S20013499-0001-LHR'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 1 page(s) on https://data-auroraco.opendata.arcgis.com.

