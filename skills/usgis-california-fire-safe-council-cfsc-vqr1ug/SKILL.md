# California Fire Safe Council (CFSC)

Public records and map data published by California Fire Safe Council (CFSC) in the United States: California Fire Safe Council Administrative Regions, County Coordinators DRAFT 06/09/2021, County Coordinators Search Map.

- **Category:** government
- **Website:** https://services3.arcgis.com/vQr1uGI9jQbwkUXM/arcgis/rest/services
- **API:** https://services3.arcgis.com/vQr1uGI9jQbwkUXM/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by California Fire Safe Council (CFSC)

`government.usgis_california_fir_services.list` · `GET /services` · passed 3/3 live tests, ~144 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_california_fir_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### California Fire Safe Council Administrative Regions (California Fire Safe Cou…

`government.usgis_california_fir_top1.get` · `GET /services/CFSCRegions/FeatureServer/0/query` · passed 3/3 live tests, ~99 ms

California Fire Safe Council Administrative Regions. Current as of June 1, 2021.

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
  "action": "government.usgis_california_fir_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### County Coordinators DRAFT 06/09/2021 (California Fire Safe Council (CFSC))

`government.usgis_california_fir_top2.get` · `GET /services/CountyCoordinators/FeatureServer/0/query` · passed 3/3 live tests, ~131 ms

CFSC County Coordinators Volunteered DRAFT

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
  "action": "government.usgis_california_fir_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### County Coordinators Search Map (California Fire Safe Council (CFSC))

`government.usgis_california_fir_top3.get` · `GET /services/CCords/FeatureServer/0/query` · passed 3/3 live tests, ~158 ms

County Coordinators Search Map, published by California Fire Safe Council (CFSC)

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
  "action": "government.usgis_california_fir_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by California Fire Safe Council (CFSC)

`government.usgis_california_fir_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~30 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"CFSCRegions"` |
| `layer` | yes | integer | `0` |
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
  "action": "government.usgis_california_fir_rows.get",
  "inputs": {
    "service": "CFSCRegions",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

