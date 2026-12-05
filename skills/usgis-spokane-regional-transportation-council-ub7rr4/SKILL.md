# Spokane Regional Transportation Council

Public records and map data published by Spokane Regional Transportation Council in the United States: Hospital, BikePlanAGOL Spring2021, 2026 Regional Bike Map WFL1.

- **Category:** government
- **Website:** https://services1.arcgis.com/Ub7Rr4y0UspW2NcJ/arcgis/rest/services
- **API:** https://services1.arcgis.com/Ub7Rr4y0UspW2NcJ/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Spokane Regional Transportation Council

`government.usgis_spokane_region_services.list` · `GET /services` · passed 3/3 live tests, ~302 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_spokane_region_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### BikePlanAGOL Spring2021 (Spokane Regional Transportation Council)

`government.usgis_spokane_region_top2.get` · `GET /services/BikePlanAGOL_Spring2021/FeatureServer/0/query` · passed 3/3 live tests, ~157 ms

SRTC regional bike network.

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
  "action": "government.usgis_spokane_region_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### 2026 Regional Bike Map WFL1 (Spokane Regional Transportation Council)

`government.usgis_spokane_region_top3.get` · `GET /services/2026_Regional_Bike_Map_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~147 ms

The Bicycle Regional Priority Network identifies existing and future bicycle facilities, including separated multi-use paths as well as bike lanes, shared lanes, and other bike facilities.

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
  "action": "government.usgis_spokane_region_top3.get",
  "inputs": {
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

- `/services/Hospital/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

