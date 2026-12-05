# Santa Clara County Planning Office TeamGIS

Public records and map data published by Santa Clara County Planning Office TeamGIS in the United States: Townships and Ranchos, Zoning, Stanford Data Layers.

- **Category:** government
- **Website:** https://services2.arcgis.com/tcv2cMrq63AgvbHF/arcgis/rest/services
- **API:** https://services2.arcgis.com/tcv2cMrq63AgvbHF/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Santa Clara County Planning Office Te…

`government.usgis_santa_clara_co_services.list` · `GET /services` · passed 3/3 live tests, ~673 ms

List the map data services published by Santa Clara County Planning Office TeamGIS

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_santa_clara_co_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Zoning (Santa Clara County Planning Office TeamGIS)

`government.usgis_santa_clara_co_top2.get` · `GET /services/PlanningOfficeDataService2/FeatureServer/0/query` · passed 3/3 live tests, ~64 ms

Official Santa Clara County Zoning Districts.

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
  "action": "government.usgis_santa_clara_co_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Stanford Data Layers (Santa Clara County Planning Office TeamGIS)

`government.usgis_santa_clara_co_top3.get` · `GET /services/Stanford_Data_Layers/FeatureServer/1/query` · passed 3/3 live tests, ~122 ms

Several data layers about Stanford. Updated 4/13/2023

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
  "action": "government.usgis_santa_clara_co_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

## Not used

- `/services/Townships_and_Ranchos/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

