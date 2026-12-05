# TC GIS

Public records and map data published by TC GIS in the United States: Evacuation Centers public view, RoadClosurePoints 2023 VIEW, Road Operational Status and Closures 2023 VIEW.

- **Category:** government
- **Website:** https://services3.arcgis.com/afQpMaliVrwHS7Ud/arcgis/rest/services
- **API:** https://services3.arcgis.com/afQpMaliVrwHS7Ud/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by TC GIS

`government.usgis_tc_gis_afqpma_services.list` · `GET /services` · passed 3/3 live tests, ~321 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_tc_gis_afqpma_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### RoadClosurePoints 2023 VIEW (TC GIS)

`government.usgis_tc_gis_afqpma_top2.get` · `GET /services/RoadClosurePoints_2023_VIEW/FeatureServer/6/query` · passed 3/3 live tests, ~210 ms

Road and lane closures in Tuolumne County, California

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
  "action": "government.usgis_tc_gis_afqpma_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Road Operational Status and Closures 2023 VIEW (TC GIS)

`government.usgis_tc_gis_afqpma_top3.get` · `GET /services/Road_Operational_Status_and_Closures_2023_VIEW/FeatureServer/1/query` · passed 3/3 live tests, ~210 ms

Road closures and detour routes in Tuolumne County, California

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
  "action": "government.usgis_tc_gis_afqpma_top3.get",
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

- `/services/EvacuationCenters_public_newView/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

