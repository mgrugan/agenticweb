# Nevada Division of Water Resources

Public records and map data published by Nevada Division of Water Resources in the United States: Roads NDOT, Groundwater Monitoring Sites and Measures, Basins State Engineer Admin Boundaries.

- **Category:** government
- **Website:** https://arcgis.water.nv.gov/arcgis/rest/services
- **API:** https://arcgis.water.nv.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Nevada Division of Water Resources

`government.usgis_arcgis_water_n_services.list` · `GET /services` · passed 3/3 live tests, ~90 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_arcgis_water_n_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Roads NDOT (Nevada Division of Water Resources)

`government.usgis_arcgis_water_n_top1.get` · `GET /services/BaseLayers/NDOT_Roads/FeatureServer/0/query` · passed 3/3 live tests, ~106 ms

Local, County and State managed roads provided by the Nevada Dept of Transportation.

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
  "action": "government.usgis_arcgis_water_n_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Groundwater Monitoring Sites and Measures (Nevada Division of Water Resources)

`government.usgis_arcgis_water_n_top2.get` · `GET /services/NDWR/Monitoring_Sites_Groundwater/FeatureServer/0/query` · passed 3/3 live tests, ~373 ms

Groundwater monitoring sites and water level measures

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
  "action": "government.usgis_arcgis_water_n_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Basins State Engineer Admin Boundaries (Nevada Division of Water Resources)

`government.usgis_arcgis_water_n_top3.get` · `GET /services/NDWR/Basins_State_Engineer_Admin_Boundaries/FeatureServer/0/query` · passed 3/3 live tests, ~361 ms

State Engineer Administrative Basin Boundaries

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
  "action": "government.usgis_arcgis_water_n_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://arcgis.water.nv.gov.

