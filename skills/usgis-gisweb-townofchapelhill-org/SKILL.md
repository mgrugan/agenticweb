# Town of Chapel Hill

Public records and map data published by Town of Chapel Hill in the United States: Public Works Section Maintenance Areas, Current Development Activity.

- **Category:** government
- **Website:** https://gisweb.townofchapelhill.org/arcgis/rest/services
- **API:** https://gisweb.townofchapelhill.org/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Town of Chapel Hill

`government.usgis_gisweb_townofc_services.list` · `GET /services` · passed 3/3 live tests, ~181 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gisweb_townofc_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Public Works Section Maintenance Areas (Town of Chapel Hill)

`government.usgis_gisweb_townofc_top1.get` · `GET /services/CorporateData/SectionMaintenanceAreas/MapServer/0/query` · passed 3/3 live tests, ~1511 ms

Public Works Section Maintenance Areas, published by Town of Chapel Hill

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
  "action": "government.usgis_gisweb_townofc_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Current Development Activity (Town of Chapel Hill)

`government.usgis_gisweb_townofc_top2.get` · `GET /services/MapServices/CurrentDevelopmentActivity/FeatureServer/0/query` · passed 3/3 live tests, ~126 ms

Point features representing the locations of major development projects for the Town of Chapel Hill categorized my their current status within the development review process.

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
  "action": "government.usgis_gisweb_townofc_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gisweb.townofchapelhill.org.

