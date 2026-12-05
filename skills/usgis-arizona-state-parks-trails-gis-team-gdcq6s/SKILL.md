# Arizona State Parks & Trails GIS Team

Public records and map data published by Arizona State Parks & Trails GIS Team in the United States: Southern AZ Road Trips, GRMO Mementos 06 28 18, 12 28 18 Comprehensive Grant Map.

- **Category:** government
- **Website:** https://services2.arcgis.com/gdcQ6sUWKP8qwBmV/arcgis/rest/services
- **API:** https://services2.arcgis.com/gdcQ6sUWKP8qwBmV/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Arizona State Parks & Trails GIS Team

`government.usgis_arizona_state_services.list` · `GET /services` · passed 3/3 live tests, ~391 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_arizona_state_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Southern AZ Road Trips (Arizona State Parks & Trails GIS Team)

`government.usgis_arizona_state_top1.get` · `GET /services/Southern_AZ_Road_Trips/FeatureServer/0/query` · passed 3/3 live tests, ~168 ms

Points and lines representing possible routes connecting multiple Arizona State Parks.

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
  "action": "government.usgis_arizona_state_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### GRMO Mementos 06 28 18 (Arizona State Parks & Trails GIS Team)

`government.usgis_arizona_state_top2.get` · `GET /services/GRMO_Mementos_Complete/FeatureServer/0/query` · passed 3/3 live tests, ~173 ms

Mementos collected at Granite Mountain Hotshots Memorial State Park.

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
  "action": "government.usgis_arizona_state_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### 12 28 18 Comprehensive Grant Map (Arizona State Parks & Trails GIS Team)

`government.usgis_arizona_state_top3.get` · `GET /services/12_28_18_Comprehensive_Grant_Map/FeatureServer/0/query` · passed 3/3 live tests, ~209 ms

Point feature classes that represent all grant projects funded by Arizona State Parks.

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
  "action": "government.usgis_arizona_state_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Arizona State Parks & Trails GIS Team

`government.usgis_arizona_state_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~51 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Southern_AZ_Road_Trips"` |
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
  "action": "government.usgis_arizona_state_rows.get",
  "inputs": {
    "service": "Southern_AZ_Road_Trips",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

