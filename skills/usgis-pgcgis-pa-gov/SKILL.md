# pgcgis.pa.gov

Public records and map data published by pgcgis.pa.gov in the United States: Hunter Access Property Reference, Certified Hunter Properties - Agricultural Deer.

- **Category:** government
- **Website:** https://pgcgis.pa.gov/arcgis/rest/services
- **API:** https://pgcgis.pa.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by pgcgis.pa.gov

`government.usgis_pgcgis_pa_services.list` · `GET /services` · passed 3/3 live tests, ~483 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_pgcgis_pa_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Hunter Access Property Reference (pgcgis.pa.gov)

`government.usgis_pgcgis_pa_top1.get` · `GET /services/LRO/Hunter_Access_Reference/MapServer/100/query` · passed 3/3 live tests, ~91 ms

Hunter Access Property Reference, published by pgcgis.pa.gov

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
  "action": "government.usgis_pgcgis_pa_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Certified Hunter Properties - Agricultural Deer (pgcgis.pa.gov)

`government.usgis_pgcgis_pa_top2.get` · `GET /services/LRO/Certified_Hunter_Properties_Agricultural_Deer/MapServer/900/query` · passed 3/3 live tests, ~97 ms

Certified Hunter program agreements for agricultural deer control.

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
  "action": "government.usgis_pgcgis_pa_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://pgcgis.pa.gov.

