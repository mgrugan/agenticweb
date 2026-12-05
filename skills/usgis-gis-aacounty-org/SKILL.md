# Anne Arundel County GIS

Public records and map data published by Anne Arundel County GIS in the United States: County Boundary, Road Functional Classifications, Watersheds.

- **Category:** government
- **Website:** https://gis.aacounty.org/arcgis/rest/services
- **API:** https://gis.aacounty.org/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Anne Arundel County GIS

`government.usgis_gis_aacounty_services.list` · `GET /services` · passed 3/3 live tests, ~50 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_aacounty_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### County Boundary (Anne Arundel County GIS)

`government.usgis_gis_aacounty_top1.get` · `GET /services/OpenData/Planning_OpenData/MapServer/49/query` · passed 3/3 live tests, ~415 ms

This is the County Boundary layer for Anne Arundel County, Maryland.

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
  "action": "government.usgis_gis_aacounty_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Road Functional Classifications (Anne Arundel County GIS)

`government.usgis_gis_aacounty_top2.get` · `GET /services/OpenData/Transportation_OpenData/MapServer/42/query` · passed 3/3 live tests, ~590 ms

To provide a functional classifications of Steets in Anne Arundel County, Maryland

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
  "action": "government.usgis_gis_aacounty_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Watersheds (Anne Arundel County GIS)

`government.usgis_gis_aacounty_top3.get` · `GET /services/OpenData/Environment_OpenData/MapServer/0/query` · passed 3/3 live tests, ~608 ms

To delineate the watershed boundaries within Anne Arundel County, Maryland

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
  "action": "government.usgis_gis_aacounty_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.aacounty.org.

