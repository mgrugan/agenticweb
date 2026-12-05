# USACE Charleston District

Public records and map data published by USACE Charleston District in the United States: Folly Beach Groins, South Carolina Beach Access Points 2023, Beach Station Lines Extended.

- **Category:** government
- **Website:** https://services7.arcgis.com/wooIevDLYznutGEM/arcgis/rest/services
- **API:** https://services7.arcgis.com/wooIevDLYznutGEM/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by USACE Charleston District

`government.usgis_usace_charlest_services.list` · `GET /services` · passed 3/3 live tests, ~279 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_usace_charlest_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Folly Beach Groins (USACE Charleston District)

`government.usgis_usace_charlest_top1.get` · `GET /services/FollyBeachGroins/FeatureServer/0/query` · passed 3/3 live tests, ~91 ms

Mapped groin structures for Folly Beach, South Carolina, supporting shoreline protection and coastal management work.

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
  "action": "government.usgis_usace_charlest_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### South Carolina Beach Access Points 2023 (USACE Charleston District)

`government.usgis_usace_charlest_top2.get` · `GET /services/Beach_Access_Points_DHEC_2023/FeatureServer/0/query` · passed 3/3 live tests, ~663 ms

Beach access points for South Carolina coastal beaches, with information on parking, accessibility, and visitor amenities. Data compiled by SC DHEC in 2023.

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
  "action": "government.usgis_usace_charlest_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Beach Station Lines Extended (USACE Charleston District)

`government.usgis_usace_charlest_top3.get` · `GET /services/Beach_Station_Lines_Extended/FeatureServer/0/query` · passed 3/3 live tests, ~122 ms

Beach station line features supporting coastal renourishment and shoreline project planning along the South Carolina coast.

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
  "action": "government.usgis_usace_charlest_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by USACE Charleston District

`government.usgis_usace_charlest_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~32 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"FollyBeachGroins"` |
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
  "action": "government.usgis_usace_charlest_rows.get",
  "inputs": {
    "service": "FollyBeachGroins",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services7.arcgis.com.

