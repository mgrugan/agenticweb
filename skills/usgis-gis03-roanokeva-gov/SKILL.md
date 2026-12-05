# City of Roanoke

Public records and map data published by City of Roanoke in the United States: Schools Elementary, Schools High, Schools Middle.

- **Category:** government
- **Website:** https://gis03.roanokeva.gov/arcgis/rest/services
- **API:** https://gis03.roanokeva.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Roanoke

`government.usgis_gis03_roanokev_services.list` · `GET /services` · passed 3/3 live tests, ~59 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis03_roanokev_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Schools Elementary (City of Roanoke)

`government.usgis_gis03_roanokev_top1.get` · `GET /services/Public/Schools_Elementary/FeatureServer/0/query` · passed 3/3 live tests, ~576 ms

Roanoke City Public Schools - Elementary Schools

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
  "action": "government.usgis_gis03_roanokev_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Schools High (City of Roanoke)

`government.usgis_gis03_roanokev_top2.get` · `GET /services/Public/Schools_High/FeatureServer/0/query` · passed 3/3 live tests, ~817 ms

Roanoke City Public Schools - High Schools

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
  "action": "government.usgis_gis03_roanokev_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Schools Middle (City of Roanoke)

`government.usgis_gis03_roanokev_top3.get` · `GET /services/Public/Schools_Middle/FeatureServer/0/query` · passed 3/3 live tests, ~603 ms

Roanoke City Public Schools - Middle Schools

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
  "action": "government.usgis_gis03_roanokev_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis03.roanokeva.gov.

