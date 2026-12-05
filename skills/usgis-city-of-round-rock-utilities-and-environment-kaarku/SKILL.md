# City of Round Rock Utilities and Environmental Services Department

Public records and map data published by City of Round Rock Utilities and Environmental Services Department in the United States: Floodzones, Survey Control Points and Benchmarks, Low to Moderate Income Population by Block Group.

- **Category:** government
- **Website:** https://services.arcgis.com/KaARkuoKF9vrGr3P/arcgis/rest/services
- **API:** https://services.arcgis.com/KaARkuoKF9vrGr3P/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Round Rock Utilities and Envi…

`government.usgis_city_of_round_services.list` · `GET /services` · passed 3/3 live tests, ~575 ms

List the map data services published by City of Round Rock Utilities and Environmental Services Department

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_round_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Floodzones (City of Round Rock Utilities and Environmental Services Department)

`government.usgis_city_of_round_top1.get` · `GET /services/FEMA_Floodzone/FeatureServer/0/query` · passed 3/3 live tests, ~146 ms

This layer contains the FEMA Floodplain in Williamson and Travis County for the City of Round Rock.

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
  "action": "government.usgis_city_of_round_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Survey Control Points and Benchmarks (City of Round Rock Utilities and Enviro…

`government.usgis_city_of_round_top2.get` · `GET /services/Survey_Control_Points_and_Benchmarks/FeatureServer/0/query` · passed 3/3 live tests, ~147 ms

This layer contains the Survey Control Points and Benchmarks for the City of Round Rock.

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
  "action": "government.usgis_city_of_round_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Round Rock Utilities and En…

`government.usgis_city_of_round_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~145 ms

Get rows from any data layer published by City of Round Rock Utilities and Environmental Services Department

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"FEMA_Floodzone"` |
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
  "action": "government.usgis_city_of_round_rows.get",
  "inputs": {
    "service": "FEMA_Floodzone",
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

## Not used

- `/services/Low_to_Moderate_Income_Population_by_Block_Group/FeatureServer/0/query`: failed live test: site returned an error

