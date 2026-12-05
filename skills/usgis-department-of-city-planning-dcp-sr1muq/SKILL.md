# Department of City Planning (DCP)

Public records and map data published by Department of City Planning (DCP) in the United States: New York State Public Schools, COVID Risk Assessment, Water in NYS (view).

- **Category:** government
- **Website:** https://services1.arcgis.com/SR1muQK0r6SVF2nb/arcgis/rest/services
- **API:** https://services1.arcgis.com/SR1muQK0r6SVF2nb/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Department of City Planning (DCP)

`government.usgis_department_of_services.list` · `GET /services` · passed 3/3 live tests, ~3123 ms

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

### Water in NYS (view) (Department of City Planning (DCP))

`government.usgis_department_of_top3.get` · `GET /services/NYS_Water_view/FeatureServer/15/query` · passed 3/3 live tests, ~326 ms

Surface and ground water in NYS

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

Crawled 0 page(s) on https://services1.arcgis.com.

## Not used

- `/services/New_York_State_Public_Schools/FeatureServer/0/query`: failed live test: site returned an error
- `/services/COVID_Risk_Assessment/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

