# City of Torrington GIS 2006-2017

Public records and map data published by City of Torrington GIS 2006-2017 in the United States: SewerManholes May 13 2021, Fiber Optic Signal Network WFL1.

- **Category:** government
- **Website:** https://services7.arcgis.com/cszgVAzZgLvRmS7T/arcgis/rest/services
- **API:** https://services7.arcgis.com/cszgVAzZgLvRmS7T/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Torrington GIS 2006-2017

`government.usgis_city_of_torrin_services.list` · `GET /services` · passed 3/3 live tests, ~401 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_torrin_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Fiber Optic Signal Network WFL1 (City of Torrington GIS 2006-2017)

`government.usgis_city_of_torrin_top2.get` · `GET /services/Fiber_Optic_Signal_Network_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~53 ms

Torrington Connecticut Traffic Division Intersection Infrastructure Draft Data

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
  "action": "government.usgis_city_of_torrin_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services7.arcgis.com.

## Not used

- `/services/SewerManholes_May_13_2021/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

