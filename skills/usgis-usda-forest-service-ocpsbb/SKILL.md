# USDA Forest Service

Public records and map data published by USDA Forest Service in the United States: La Plata DRAFT Priorities WFL1, LandOwnership CO NM, CPLA Boundary.

- **Category:** government
- **Website:** https://services8.arcgis.com/OcpsbB1t6G1k007e/arcgis/rest/services
- **API:** https://services8.arcgis.com/OcpsbB1t6G1k007e/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by USDA Forest Service

`government.usgis_usda_forest_se_services.list` · `GET /services` · passed 3/3 live tests, ~470 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_usda_forest_se_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### La Plata DRAFT Priorities WFL1 (USDA Forest Service)

`government.usgis_usda_forest_se_top1.get` · `GET /services/La_Plata_DRAFT_Priorities_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~113 ms

Primary DRAFT map of combined initiative priorities for La Plata County, CO.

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
  "action": "government.usgis_usda_forest_se_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by USDA Forest Service

`government.usgis_usda_forest_se_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~37 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"La_Plata_DRAFT_Priorities_WFL1"` |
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
  "action": "government.usgis_usda_forest_se_rows.get",
  "inputs": {
    "service": "La_Plata_DRAFT_Priorities_WFL1",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services8.arcgis.com.

## Not used

- `/services/LandOwnership_CO_NM/FeatureServer/0/query`: failed live test: site returned an error
- `/services/CPLA_Boundary/FeatureServer/0/query`: failed live test: site returned an error

