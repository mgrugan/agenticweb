# North Dakota Department of Environmental Quality

Public records and map data published by North Dakota Department of Environmental Quality in the United States: Western Groundwater Monitoring Program Aquifers - 2021 Update, Agricultural Groundwater Monitoring Program Aquifers - 2021 Update, Lower Missouri Basin.

- **Category:** government
- **Website:** https://services1.arcgis.com/AULS0vxTrRlzLLY1/arcgis/rest/services
- **API:** https://services1.arcgis.com/AULS0vxTrRlzLLY1/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by North Dakota Department of Environmen…

`government.usgis_north_dakota_d_services.list` · `GET /services` · passed 3/3 live tests, ~270 ms

List the map data services published by North Dakota Department of Environmental Quality

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_north_dakota_d_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Lower Missouri Basin (North Dakota Department of Environmental Quality)

`government.usgis_north_dakota_d_top3.get` · `GET /services/Lower_Missouri_Basin/FeatureServer/0/query` · passed 3/3 live tests, ~109 ms

Lower Missouri Basin, published by North Dakota Department of Environmental Quality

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
  "action": "government.usgis_north_dakota_d_top3.get",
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

- `/services/WesternMonitoringProgram2021_Join/FeatureServer/0/query`: failed live test: site returned an error
- `/services/AgMonitoringProgram2021/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

