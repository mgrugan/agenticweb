# City of Boise

Public records and map data published by City of Boise in the United States: Ada County R2R Interactive App Layers, Urban and Foothill Ridge to River Trails, Greenbelt DOTS Milepost Markers.

- **Category:** government
- **Website:** https://services1.arcgis.com/WHM6qC35aMtyAAlN/arcgis/rest/services
- **API:** https://services1.arcgis.com/WHM6qC35aMtyAAlN/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Boise

`government.usgis_city_of_boise_services.list` · `GET /services` · passed 3/3 live tests, ~291 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_boise_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Ada County R2R Interactive App Layers (City of Boise)

`government.usgis_city_of_boise_top1.get` · `GET /services/Ridge_to_Rivers_Trails_Assessment_Map_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~52 ms

Layers for Ada County R2R Interactive Map Application.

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
  "action": "government.usgis_city_of_boise_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Urban and Foothill Ridge to River Trails (City of Boise)

`government.usgis_city_of_boise_top2.get` · `GET /services/Boise_Parks_Trails_Open_Data/FeatureServer/0/query` · passed 3/3 live tests, ~73 ms

Trails maintained by the City of Boise Parks and Recreation and other local agencies and organizations.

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
  "action": "government.usgis_city_of_boise_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Greenbelt DOTS Milepost Markers (City of Boise)

`government.usgis_city_of_boise_top3.get` · `GET /services/GreenbeltDOTSMileMarkers/FeatureServer/0/query` · passed 3/3 live tests, ~100 ms

Boise River Greenbelt DOTS (Distance and Orientation Trail System) milepost markers.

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
  "action": "government.usgis_city_of_boise_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Boise

`government.usgis_city_of_boise_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~53 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Ridge_to_Rivers_Trails_Assessment_Map_WFL1"` |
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
  "action": "government.usgis_city_of_boise_rows.get",
  "inputs": {
    "service": "Ridge_to_Rivers_Trails_Assessment_Map_WFL1",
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

