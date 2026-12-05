# Water Resource Information System (WRIS)

Public records and map data published by Water Resource Information System (WRIS) in the United States: MenifeeCoFlexE, Manhole, Mont Waterlines.

- **Category:** government
- **Website:** https://services3.arcgis.com/aaZhjjkUqOHS7oRg/arcgis/rest/services
- **API:** https://services3.arcgis.com/aaZhjjkUqOHS7oRg/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Water Resource Information System (WRIS)

`government.usgis_water_resource_services.list` · `GET /services` · passed 3/3 live tests, ~235 ms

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

### MenifeeCoFlexE (Water Resource Information System (WRIS))

`government.usgis_water_resource_top1.get` · `GET /services/MenifeeCoFlexE/FeatureServer/0/query` · passed 3/3 live tests, ~129 ms

MenifeeCoFlexE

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
  "action": "government.usgis_water_resource_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Manhole (Water Resource Information System (WRIS))

`government.usgis_water_resource_top2.get` · `GET /services/Manhole/FeatureServer/0/query` · passed 3/3 live tests, ~93 ms

The purpose of this feature class is to illustrate the location of manholes for public wastewater systems in the Commonwealth of Kentucky as collected by...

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
  "action": "government.usgis_water_resource_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Mont Waterlines (Water Resource Information System (WRIS))

`government.usgis_water_resource_top3.get` · `GET /services/Mont_Waterlines/FeatureServer/162/query` · passed 3/3 live tests, ~123 ms

The purpose of this feature class is to illustrate the location of waterlines in public water systems in the Commonwealth of Kentucky as collected by Kentucky’s Area Development Districts and provided by the Kentucky Division of Water. The locations of waterlines, along with the basic attribute data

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

### Get rows from any data layer published by Water Resource Information System (…

`government.usgis_water_resource_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~115 ms

Get rows from any data layer published by Water Resource Information System (WRIS)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"MenifeeCoFlexE"` |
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
  "action": "government.usgis_water_resource_rows.get",
  "inputs": {
    "service": "MenifeeCoFlexE",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

