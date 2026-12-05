# Nevada Legislative Counsel Bureau

Public records and map data published by Nevada Legislative Counsel Bureau in the United States: Nevada Counties (polygon), Nevada Congressional Districts (2021), Nevada State Senate Districts (2021).

- **Category:** government
- **Website:** https://services9.arcgis.com/UU5yXg9PV67U0ebq/arcgis/rest/services
- **API:** https://services9.arcgis.com/UU5yXg9PV67U0ebq/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Nevada Legislative Counsel Bureau

`government.usgis_nevada_legisla_services.list` · `GET /services` · passed 3/3 live tests, ~128 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_nevada_legisla_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Nevada Counties (polygon) (Nevada Legislative Counsel Bureau)

`government.usgis_nevada_legisla_top1.get` · `GET /services/Counties/FeatureServer/0/query` · passed 3/3 live tests, ~73 ms

Nevada county borders.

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
  "action": "government.usgis_nevada_legisla_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Nevada Congressional Districts (2021) (Nevada Legislative Counsel Bureau)

`government.usgis_nevada_legisla_top2.get` · `GET /services/2021Congressional_Final_SB1_Amd2/FeatureServer/3/query` · passed 3/3 live tests, ~72 ms

Nevada congressional districts resulting from the 2021 redistricting cycle.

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
  "action": "government.usgis_nevada_legisla_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Nevada State Senate Districts (2021) (Nevada Legislative Counsel Bureau)

`government.usgis_nevada_legisla_top3.get` · `GET /services/2021Senate_Final_SB1_Amd2/FeatureServer/1/query` · passed 3/3 live tests, ~78 ms

Nevada State Senate districts resulting from the 2021 redistricting cycle.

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
  "action": "government.usgis_nevada_legisla_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Nevada Legislative Counsel Bureau

`government.usgis_nevada_legisla_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~30 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Counties"` |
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
  "action": "government.usgis_nevada_legisla_rows.get",
  "inputs": {
    "service": "Counties",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services9.arcgis.com.

