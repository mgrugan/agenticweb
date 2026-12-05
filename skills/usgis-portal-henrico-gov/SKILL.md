# portal.henrico.gov

Public records and map data published by portal.henrico.gov in the United States: Water Service Lines, Sewer Laterals, Community SFHA Boundaries.

- **Category:** government
- **Website:** https://portal.henrico.gov/mapping/rest/services
- **API:** https://portal.henrico.gov/mapping/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by portal.henrico.gov

`government.usgis_portal_henrico_services.list` · `GET /services` · passed 3/3 live tests, ~75 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_portal_henrico_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Water Service Lines (portal.henrico.gov)

`government.usgis_portal_henrico_top1.get` · `GET /services/Layers/Water_Service_Lines/MapServer/0/query` · passed 3/3 live tests, ~3401 ms

Water Service Lines

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"1=1"` |
| `outFields` | no | string |  |
| `orderByFields` | no | string |  |
| `returnGeometry` | yes | boolean | `false` |
| `resultRecordCount` | yes | integer | `5` |
| `resultOffset` | no | integer |  |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_portal_henrico_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Sewer Laterals (portal.henrico.gov)

`government.usgis_portal_henrico_top2.get` · `GET /services/Layers/Sewer_Laterals/MapServer/0/query` · passed 3/3 live tests, ~2008 ms

Sewer Laterals

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"1=1"` |
| `outFields` | no | string |  |
| `orderByFields` | no | string |  |
| `returnGeometry` | yes | boolean | `false` |
| `resultRecordCount` | yes | integer | `5` |
| `resultOffset` | no | integer |  |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_portal_henrico_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Community SFHA Boundaries (portal.henrico.gov)

`government.usgis_portal_henrico_top3.get` · `GET /services/DPW/Community_SFHA_Boundaries/FeatureServer/0/query` · passed 3/3 live tests, ~193 ms

The County Floodplain layer shows the boundary of the County managed floodplain.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"1=1"` |
| `outFields` | no | string |  |
| `orderByFields` | no | string |  |
| `returnGeometry` | yes | boolean | `false` |
| `resultRecordCount` | yes | integer | `5` |
| `resultOffset` | no | integer |  |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_portal_henrico_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://portal.henrico.gov.

