# gisdata.pima.gov

Public records and map data published by gisdata.pima.gov in the United States: Census Tracts - 2010, Jurisdictional Boundaries.

- **Category:** government
- **Website:** https://gisdata.pima.gov/arcgis1/rest/services
- **API:** https://gisdata.pima.gov/arcgis1/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gisdata.pima.gov

`government.usgis_gisdata_pima_services.list` · `GET /services` · passed 3/3 live tests, ~87 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gisdata_pima_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Census Tracts - 2010 (gisdata.pima.gov)

`government.usgis_gisdata_pima_top1.get` · `GET /services/GISOpenData/Demographics/MapServer/0/query` · passed 3/3 live tests, ~94 ms

Census Tracts - 2010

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
  "action": "government.usgis_gisdata_pima_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Jurisdictional Boundaries (gisdata.pima.gov)

`government.usgis_gisdata_pima_top2.get` · `GET /services/GISOpenData/Boundaries/MapServer/14/query` · passed 3/3 live tests, ~119 ms

Jurisdiction Boundaries displays incorporated and unincorporated areas within Pima County.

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
  "action": "government.usgis_gisdata_pima_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gisdata.pima.gov.

