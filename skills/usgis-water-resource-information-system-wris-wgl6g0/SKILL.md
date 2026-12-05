# Water Resource Information System (WRIS)

Public records and map data published by Water Resource Information System (WRIS) in the United States: Greenup Water Line, GreenupTreatmentPlant, GCPS Master WFL1 view.

- **Category:** government
- **Website:** https://services3.arcgis.com/wgL6G0KGkxrDf0MM/arcgis/rest/services
- **API:** https://services3.arcgis.com/wgL6G0KGkxrDf0MM/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Water Resource Information System (WRIS)

`government.usgis_water_resource_services.list` · `GET /services` · passed 3/3 live tests, ~141 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_water_resource_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### GCPS Master WFL1 view (Water Resource Information System (WRIS))

`government.usgis_water_resource_top3.get` · `GET /services/GCPS_Master_WFL1_view/FeatureServer/37/query` · passed 3/3 live tests, ~679 ms

Greenup County Master Map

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
  "action": "government.usgis_water_resource_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

## Not used

- `/services/Greenup_Water_Line/FeatureServer/0/query`: failed live test: site returned an error
- `/services/GreenupTreatmentPlant/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

