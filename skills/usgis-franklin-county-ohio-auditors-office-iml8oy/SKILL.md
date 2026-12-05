# Franklin County Ohio Auditors Office

Public records and map data published by Franklin County Ohio Auditors Office in the United States: UA School District, UA LBRS Address Points Layer, BZAP.

- **Category:** government
- **Website:** https://services5.arcgis.com/ImL8oyfZuCxsvjaT/arcgis/rest/services
- **API:** https://services5.arcgis.com/ImL8oyfZuCxsvjaT/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Franklin County Ohio Auditors Office

`government.usgis_franklin_count_services.list` · `GET /services` · passed 3/3 live tests, ~300 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_franklin_count_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### UA School District (Franklin County Ohio Auditors Office)

`government.usgis_franklin_count_top1.get` · `GET /services/UA_School_District/FeatureServer/0/query` · passed 3/3 live tests, ~141 ms

Upper Arlington, Ohio School Attendance Areas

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
  "action": "government.usgis_franklin_count_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### UA LBRS Address Points Layer (Franklin County Ohio Auditors Office)

`government.usgis_franklin_count_top2.get` · `GET /services/UA_LBRS_Address_Points_Layer/FeatureServer/0/query` · passed 3/3 live tests, ~148 ms

The Address Point layer contains point (XY) locations for all addressable structures. Each point represents a single address. This file is part of the State wide LBRS program to help update ODOTs address inventory and provide accurate and up to date information to local agencies. This particular fil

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
  "action": "government.usgis_franklin_count_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### BZAP (Franklin County Ohio Auditors Office)

`government.usgis_franklin_count_top3.get` · `GET /services/BZAP/FeatureServer/0/query` · passed 3/3 live tests, ~149 ms

City of Upper Arlington, Ohio BZAP Data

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
  "action": "government.usgis_franklin_count_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Franklin County Ohio Auditors Office

`government.usgis_franklin_count_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~37 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"UA_School_District"` |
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
  "action": "government.usgis_franklin_count_rows.get",
  "inputs": {
    "service": "UA_School_District",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

