# Tennessee Legislature

Public records and map data published by Tennessee Legislature in the United States: TN City Boundaries, TN Congressional Districts, National Register Of Historic Places Boundaries - Tennessee.

- **Category:** government
- **Website:** https://tnmap.tn.gov/arcgis/rest/services
- **API:** https://tnmap.tn.gov/arcgis/rest
- **robots.txt:** 5 rules apply
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Tennessee Legislature

`government.usgis_tnmap_tn_services.list` · `GET /services` · passed 3/3 live tests, ~405 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_tnmap_tn_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### TN City Boundaries (Tennessee Legislature)

`government.usgis_tnmap_tn_top1.get` · `GET /services/ADMINISTRATIVE_BOUNDARIES/COUNTY_BOUNDARIES_AND_CITY_BOUNDARIES/MapServer/0/query` · passed 3/3 live tests, ~209 ms

TN City Boundaries, published by Tennessee Legislature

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
  "action": "government.usgis_tnmap_tn_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### TN Congressional Districts (Tennessee Legislature)

`government.usgis_tnmap_tn_top2.get` · `GET /services/ADMINISTRATIVE_BOUNDARIES/LEGISLATIVE_DISTRICTS/MapServer/0/query` · passed 3/3 live tests, ~348 ms

TN Congressional Districts, published by Tennessee Legislature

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
  "action": "government.usgis_tnmap_tn_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### National Register Of Historic Places Boundaries - Tennessee (Tennessee Legisl…

`government.usgis_tnmap_tn_top3.get` · `GET /services/HISTORICAL/NATIONAL_REGISTER_TN/MapServer/0/query` · passed 3/3 live tests, ~333 ms

Current Properties and districts (Boundaries) listed in the National Register of Historic Places within Tennessee.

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
  "action": "government.usgis_tnmap_tn_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://tnmap.tn.gov.

