# U.S. Department of Agriculture

Public records and map data published by U.S. Department of Agriculture in the United States: ArcGIS Shared Map WFL1, YMCAs 2016, FY21 FNS CACFP SFSP Eligibility.

- **Category:** government
- **Website:** https://services1.arcgis.com/RLQu0rK7h4kbsBq5/arcgis/rest/services
- **API:** https://services1.arcgis.com/RLQu0rK7h4kbsBq5/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by U.S. Department of Agriculture

`government.usgis_u_s_department_services.list` · `GET /services` · passed 3/3 live tests, ~123 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_u_s_department_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### ArcGIS Shared Map WFL1 (U.S. Department of Agriculture)

`government.usgis_u_s_department_top1.get` · `GET /services/ArcGIS_Shared_Map_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~159 ms

ArcGIS Shared Map WFL1, published by U.S. Department of Agriculture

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
  "action": "government.usgis_u_s_department_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### FY21 FNS CACFP SFSP Eligibility (U.S. Department of Agriculture)

`government.usgis_u_s_department_top3.get` · `GET /services/FY21_FNS_CACFP_SFSP_Eligibility/FeatureServer/0/query` · passed 3/3 live tests, ~172 ms

Fiscal Year 2021 CACFP and SFSP area eligibility using census data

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
  "action": "government.usgis_u_s_department_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by U.S. Department of Agriculture

`government.usgis_u_s_department_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~54 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"ArcGIS_Shared_Map_WFL1"` |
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
  "action": "government.usgis_u_s_department_rows.get",
  "inputs": {
    "service": "ArcGIS_Shared_Map_WFL1",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

## Not used

- `/services/YMCAs_2016/FeatureServer/0/query`: failed live test: site returned an error

