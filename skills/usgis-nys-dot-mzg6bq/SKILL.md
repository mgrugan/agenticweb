# NYS DOT

Public records and map data published by NYS DOT in the United States: LV towns sanborns links, highways bridges expressways, subways dynamic.

- **Category:** government
- **Website:** https://services.arcgis.com/MzG6bQaHRf11xguY/arcgis/rest/services
- **API:** https://services.arcgis.com/MzG6bQaHRf11xguY/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by NYS DOT

`government.usgis_nys_dot_mzg6bq_services.list` · `GET /services` · passed 3/3 live tests, ~305 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_nys_dot_mzg6bq_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### LV towns sanborns links (NYS DOT)

`government.usgis_nys_dot_mzg6bq_top1.get` · `GET /services/LV_towns_sanborns_links/FeatureServer/0/query` · passed 3/3 live tests, ~102 ms

Municipal polygons in which Sanborn maps were created. Lehigh and Northampton counties, PA. With URLs to PSU Digital Maps Sanborn Collection.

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
  "action": "government.usgis_nys_dot_mzg6bq_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Highways bridges expressways (NYS DOT)

`government.usgis_nys_dot_mzg6bq_top2.get` · `GET /services/highways_bridges_expressways/FeatureServer/1/query` · passed 3/3 live tests, ~716 ms

highway, bridge, and expressway data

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
  "action": "government.usgis_nys_dot_mzg6bq_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Subways dynamic (NYS DOT)

`government.usgis_nys_dot_mzg6bq_top3.get` · `GET /services/subways_dynamic/FeatureServer/0/query` · passed 3/3 live tests, ~178 ms

Subway data, online to do arc data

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
  "action": "government.usgis_nys_dot_mzg6bq_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by NYS DOT

`government.usgis_nys_dot_mzg6bq_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~67 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"LV_towns_sanborns_links"` |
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
  "action": "government.usgis_nys_dot_mzg6bq_rows.get",
  "inputs": {
    "service": "LV_towns_sanborns_links",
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

