# Charleston County GIS

Public records and map data published by Charleston County GIS in the United States: Curbside Recycling Pickup Days, Charleston County Tax Districts, Land Use Classification.

- **Category:** government
- **Website:** https://services.arcgis.com/jR9eNCjAkxwH2nLe/arcgis/rest/services
- **API:** https://services.arcgis.com/jR9eNCjAkxwH2nLe/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Charleston County GIS

`government.usgis_charleston_cou_services.list` · `GET /services` · passed 3/3 live tests, ~966 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_charleston_cou_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Curbside Recycling Pickup Days (Charleston County GIS)

`government.usgis_charleston_cou_top1.get` · `GET /services/Curbside_Recycling_Days/FeatureServer/0/query` · passed 3/3 live tests, ~73 ms

This layer provides curbside recycling route and pickup day information for Charleston County service areas served by Republic.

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
  "action": "government.usgis_charleston_cou_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Charleston County Tax Districts (Charleston County GIS)

`government.usgis_charleston_cou_top2.get` · `GET /services/Charleston_County_Tax_Districts/FeatureServer/2/query` · passed 3/3 live tests, ~203 ms

This service provides Charleston County tax district boundaries and related district references for local government mapping and administration.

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
  "action": "government.usgis_charleston_cou_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Land Use Classification (Charleston County GIS)

`government.usgis_charleston_cou_top3.get` · `GET /services/Land_Use/FeatureServer/23/query` · passed 3/3 live tests, ~132 ms

This service provides Charleston County land use classifications for GIS mapping, assessor reference, and planning workflows. It is maintained by CCGIS and updated quarterly.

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
  "action": "government.usgis_charleston_cou_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Charleston County GIS

`government.usgis_charleston_cou_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~87 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Curbside_Recycling_Days"` |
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
  "action": "government.usgis_charleston_cou_rows.get",
  "inputs": {
    "service": "Curbside_Recycling_Days",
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

