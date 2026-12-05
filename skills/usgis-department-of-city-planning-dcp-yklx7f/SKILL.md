# Department of City Planning (DCP)

Public records and map data published by Department of City Planning (DCP) in the United States: CFR Partner Sites FY26 WFL1, New York City School Districts, ReachOut and Read hosted.

- **Category:** government
- **Website:** https://services2.arcgis.com/YKLX7f1W9GqLuyBB/arcgis/rest/services
- **API:** https://services2.arcgis.com/YKLX7f1W9GqLuyBB/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Department of City Planning (DCP)

`government.usgis_department_of_services.list` · `GET /services` · passed 3/3 live tests, ~979 ms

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

### CFR Partner Sites FY26 WFL1 (Department of City Planning (DCP))

`government.usgis_department_of_top1.get` · `GET /services/CFR_Partner_Sites_FY26_WFL1/FeatureServer/16/query` · passed 3/3 live tests, ~122 ms

CFR Partner Sites FY26 WFL1, published by Department of City Planning (DCP)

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

`government.usgis_department_of_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~38 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"CFR_Partner_Sites_FY26_WFL1"` |
| `layer` | yes | integer | `16` |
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
    "service": "CFR_Partner_Sites_FY26_WFL1",
    "layer": 16,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

## Not used

- `/services/New_York_City_School_Districts/FeatureServer/0/query`: failed live test: site returned an error
- `/services/ReachOut_and_Read/FeatureServer/0/query`: failed live test: site returned an error

