# Iowa Department of Transportation - Research & Analytics

Public records and map data published by Iowa Department of Transportation - Research & Analytics in the United States: Counties, NROC Boundaries, City Boundaries.

- **Category:** government
- **Website:** https://services.arcgis.com/CHjpJeHqytL8t8op/arcgis/rest/services
- **API:** https://services.arcgis.com/CHjpJeHqytL8t8op/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Iowa Department of Transportation - R…

`government.usgis_iowa_departmen_services.list` · `GET /services` · passed 3/3 live tests, ~862 ms

List the map data services published by Iowa Department of Transportation - Research & Analytics

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_iowa_departmen_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### NROC Boundaries (Iowa Department of Transportation - Research & Analytics)

`government.usgis_iowa_departmen_top2.get` · `GET /services/NROC_Boundaries/FeatureServer/1/query` · passed 3/3 live tests, ~119 ms

The boundaries of each EDD in Nebraska.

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
  "action": "government.usgis_iowa_departmen_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### City Boundaries (Iowa Department of Transportation - Research & Analytics)

`government.usgis_iowa_departmen_top3.get` · `GET /services/City_Boundary/FeatureServer/27/query` · passed 3/3 live tests, ~178 ms

City Boundary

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
  "action": "government.usgis_iowa_departmen_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

## Not used

- `/services/Counties/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

