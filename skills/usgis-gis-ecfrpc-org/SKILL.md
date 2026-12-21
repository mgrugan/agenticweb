# gis.ecfrpc.org

Public records and map data published by gis.ecfrpc.org in the United States: Intermediate Low 2040, Intermediate High 2070, Intermediate Low 2070.

- **Category:** government
- **Website:** https://gis.ecfrpc.org/arcgis/rest/services
- **API:** https://gis.ecfrpc.org/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.ecfrpc.org

`government.usgis_gis_ecfrpc_services.list` · `GET /services` · passed 3/3 live tests, ~130 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_ecfrpc_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Intermediate Low 2040 (gis.ecfrpc.org)

`government.usgis_gis_ecfrpc_top1.get` · `GET /services/Hosted/Intermediate_Low_2040/FeatureServer/5/query` · passed 3/3 live tests, ~155 ms

Intermediate low 2040 sea-level rise (SLR) and surge scenarios per Florida statute for the City of Satellite Beach.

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
  "action": "government.usgis_gis_ecfrpc_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Intermediate High 2070 (gis.ecfrpc.org)

`government.usgis_gis_ecfrpc_top2.get` · `GET /services/Hosted/Intermediate_High_2070/FeatureServer/0/query` · passed 3/3 live tests, ~83 ms

Intermediate high 2070 sea-level rise (SLR) and surge scenarios per Florida statute for the City of Satellite Beach.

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
  "action": "government.usgis_gis_ecfrpc_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Intermediate Low 2070 (gis.ecfrpc.org)

`government.usgis_gis_ecfrpc_top3.get` · `GET /services/Hosted/Intermediate_Low_2070/FeatureServer/0/query` · passed 3/3 live tests, ~52 ms

Intermediate low 2070 sea-level rise (SLR) and surge scenarios per Florida statute for the City of Satellite Beach.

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
  "action": "government.usgis_gis_ecfrpc_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.ecfrpc.org.

