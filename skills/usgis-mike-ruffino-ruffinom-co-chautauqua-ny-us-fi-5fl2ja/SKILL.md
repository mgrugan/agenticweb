# Mike Ruffino ruffinom@co.chautauqua.ny.us Finance

Public records and map data published by Mike Ruffino ruffinom@co.chautauqua.ny.us Finance in the United States: CHQ Ag Districts, Sewer Districts.

- **Category:** government
- **Website:** https://services3.arcgis.com/5FL2JAlR9nTU3EyG/arcgis/rest/services
- **API:** https://services3.arcgis.com/5FL2JAlR9nTU3EyG/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Mike Ruffino ruffinom@co.chautauqua.n…

`government.usgis_mike_ruffino_r_services.list` · `GET /services` · passed 3/3 live tests, ~180 ms

List the map data services published by Mike Ruffino ruffinom@co.chautauqua.ny.us Finance

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_mike_ruffino_r_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### CHQ Ag Districts (Mike Ruffino ruffinom@co.chautauqua.ny.us Finance)

`government.usgis_mike_ruffino_r_top1.get` · `GET /services/All_Ag__Districts_2023/FeatureServer/0/query` · passed 3/3 live tests, ~182 ms

Ag. District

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
  "action": "government.usgis_mike_ruffino_r_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Mike Ruffino ruffinom@co.chautauqua…

`government.usgis_mike_ruffino_r_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~31 ms

Get rows from any data layer published by Mike Ruffino ruffinom@co.chautauqua.ny.us Finance

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"All_Ag__Districts_2023"` |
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
  "action": "government.usgis_mike_ruffino_r_rows.get",
  "inputs": {
    "service": "All_Ag__Districts_2023",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

## Not used

- `/services/Sewer_Districts/FeatureServer/0/query`: failed live test: site returned an error

