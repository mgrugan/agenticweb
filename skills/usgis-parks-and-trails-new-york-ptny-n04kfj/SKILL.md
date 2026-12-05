# Parks and Trails New York (PTNY)

Public records and map data published by Parks and Trails New York (PTNY) in the United States: Empire State Trail - Small Scale (Public View), PTNY Greenway Trails, Certified Bike Friendly NY Businesses (Public View).

- **Category:** government
- **Website:** https://services8.arcgis.com/n04kfJI3iJERUht5/arcgis/rest/services
- **API:** https://services8.arcgis.com/n04kfJI3iJERUht5/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Parks and Trails New York (PTNY)

`government.usgis_parks_and_trai_services.list` · `GET /services` · passed 3/3 live tests, ~176 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_parks_and_trai_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### PTNY Greenway Trails (Parks and Trails New York (PTNY))

`government.usgis_parks_and_trai_top2.get` · `GET /services/PTNY_Greenway_Trails/FeatureServer/0/query` · passed 3/3 live tests, ~110 ms

Existing, planned, and proposed greenway trails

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
  "action": "government.usgis_parks_and_trai_top2.get",
  "inputs": {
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

- `/services/EST_TRAIL_MASTER_view/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Certified_Bike_Friendly_New_York_Business_From_Survey123/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

