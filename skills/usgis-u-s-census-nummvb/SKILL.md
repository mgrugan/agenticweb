# U.S. Census

Public records and map data published by U.S. Census in the United States: Houston Area Open Location Code Multi-Level Grids, HHD Multi-Service Centers and Health Centers, METRO Transit Centers.

- **Category:** government
- **Website:** https://services.arcgis.com/NummVBqZSIJKUeVR/arcgis/rest/services
- **API:** https://services.arcgis.com/NummVBqZSIJKUeVR/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by U.S. Census

`government.usgis_u_s_census_num_services.list` · `GET /services` · passed 3/3 live tests, ~4515 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_u_s_census_num_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Houston Area Open Location Code Multi-Level Grids (U.S. Census)

`government.usgis_u_s_census_num_top1.get` · `GET /services/COH_OLC_GRIDS/FeatureServer/0/query` · passed 3/3 live tests, ~91 ms

Houston Area Open Location Code Multi-Level Grids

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
  "action": "government.usgis_u_s_census_num_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### HHD Multi-Service Centers and Health Centers (U.S. Census)

`government.usgis_u_s_census_num_top2.get` · `GET /services/HHD_MSCs_HCs/FeatureServer/0/query` · passed 3/3 live tests, ~126 ms

Houston Health Department multi-service centers and health centers (verified October 2024)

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
  "action": "government.usgis_u_s_census_num_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### METRO Transit Centers (U.S. Census)

`government.usgis_u_s_census_num_top3.get` · `GET /services/METRO_Transit_Centers/FeatureServer/1/query` · passed 3/3 live tests, ~130 ms

COHGIS METRO Transit Centers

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
  "action": "government.usgis_u_s_census_num_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by U.S. Census

`government.usgis_u_s_census_num_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~87 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"COH_OLC_GRIDS"` |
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
  "action": "government.usgis_u_s_census_num_rows.get",
  "inputs": {
    "service": "COH_OLC_GRIDS",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

