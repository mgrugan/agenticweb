# Department of City Planning (DCP)

Public records and map data published by Department of City Planning (DCP) in the United States: City Council Districts, Community Districts, CJF Clean Energy.

- **Category:** government
- **Website:** https://services3.arcgis.com/J2ZBmpsi6amxxaYM/arcgis/rest/services
- **API:** https://services3.arcgis.com/J2ZBmpsi6amxxaYM/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Department of City Planning (DCP)

`government.usgis_department_of_services.list` · `GET /services` · passed 3/3 live tests, ~352 ms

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

### CJF Clean Energy (Department of City Planning (DCP))

`government.usgis_department_of_top3.get` · `GET /services/CJF_Clean_Energy/FeatureServer/9/query` · passed 3/3 live tests, ~82 ms

CJF Clean Energy, published by Department of City Planning (DCP)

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
  "action": "government.usgis_department_of_top3.get",
  "inputs": {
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

- `/services/City_Council_Districts/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Community_Districts/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

