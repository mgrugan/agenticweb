# Virginia Department of Rail and Public Transportation (DRPT)

Public records and map data published by Virginia Department of Rail and Public Transportation (DRPT) in the United States: Service: Virginia Public Transportation, Service: Virginia Breeze (Routes and Stops), Virginia Statewide Rail.

- **Category:** government
- **Website:** https://services9.arcgis.com/9oDT7ErWemWCzvY7/arcgis/rest/services
- **API:** https://services9.arcgis.com/9oDT7ErWemWCzvY7/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Virginia Department of Rail and Publi…

`government.usgis_virginia_depar_services.list` · `GET /services` · passed 3/3 live tests, ~253 ms

List the map data services published by Virginia Department of Rail and Public Transportation (DRPT)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_virginia_depar_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Service: Virginia Public Transportation (Virginia Department of Rail and Publ…

`government.usgis_virginia_depar_top1.get` · `GET /services/Transit_Data_October_2021/FeatureServer/1/query` · passed 3/3 live tests, ~105 ms

Dataset displaying public transportation services in Virginia. This dataset contains information related to transit services in Virginia including the location of transit stops and transit routes, demand response, microtransit, and ADA paratransit service zones. Updated July 2026.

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
  "action": "government.usgis_virginia_depar_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Service: Virginia Breeze (Routes and Stops) (Virginia Department of Rail and …

`government.usgis_virginia_depar_top2.get` · `GET /services/Virginia_Breeze/FeatureServer/2/query` · passed 3/3 live tests, ~110 ms

Layer showing Virginia Breeze routes and stops throughout Virginia. Last updated 6/3/2026.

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
  "action": "government.usgis_virginia_depar_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Virginia Statewide Rail (Virginia Department of Rail and Public Transportatio…

`government.usgis_virginia_depar_top3.get` · `GET /services/Statewide_Rail/FeatureServer/1/query` · passed 3/3 live tests, ~91 ms

Rail lines in the Commonwealth of Virginia.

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
  "action": "government.usgis_virginia_depar_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Virginia Department of Rail and Pub…

`government.usgis_virginia_depar_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~35 ms

Get rows from any data layer published by Virginia Department of Rail and Public Transportation (DRPT)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Transit_Data_October_2021"` |
| `layer` | yes | integer | `1` |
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
  "action": "government.usgis_virginia_depar_rows.get",
  "inputs": {
    "service": "Transit_Data_October_2021",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services9.arcgis.com.

