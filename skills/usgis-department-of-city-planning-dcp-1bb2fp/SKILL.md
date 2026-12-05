# Department of City Planning (DCP)

Public records and map data published by Department of City Planning (DCP) in the United States: nyzd join 2024 CD, Mask 20.

- **Category:** government
- **Website:** https://services7.arcgis.com/1bb2fpTa8WPR6lg2/arcgis/rest/services
- **API:** https://services7.arcgis.com/1bb2fpTa8WPR6lg2/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Department of City Planning (DCP)

`government.usgis_department_of_services.list` · `GET /services` · passed 3/3 live tests, ~800 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_department_of_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Nyzd join 2024 CD (Department of City Planning (DCP))

`government.usgis_department_of_top1.get` · `GET /services/nyzd_join_2024_CD/FeatureServer/0/query` · passed 3/3 live tests, ~681 ms

Zoning districts for New York City. Data is updated monthly.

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
  "action": "government.usgis_department_of_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Department of City Planning (DCP)

`government.usgis_department_of_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~603 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"nyzd_join_2024_CD"` |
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
  "action": "government.usgis_department_of_rows.get",
  "inputs": {
    "service": "nyzd_join_2024_CD",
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

## Not used

- `/services/Council_Districts_2024_Clip_shore/FeatureServer/0/query`: failed live test: site returned an error

