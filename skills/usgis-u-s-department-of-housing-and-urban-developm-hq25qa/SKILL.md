# U.S. Department of Housing and Urban Development

Public records and map data published by U.S. Department of Housing and Urban Development in the United States: Alabama Boundary, Alabama COVID19 Cases, TEST Join Features to Alabama COVID19 Cases by County of Residence.

- **Category:** government
- **Website:** https://services1.arcgis.com/Hq25QaB70BoKJFTa/arcgis/rest/services
- **API:** https://services1.arcgis.com/Hq25QaB70BoKJFTa/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Alabama Boundary (U.S. Department of Housing and Urban Development)

`government.usgis_u_s_department_top1.get` · `GET /services/Alabama_Boundary/FeatureServer/0/query` · passed 3/3 live tests, ~117 ms

Alabama Boundary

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
  "action": "government.usgis_u_s_department_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Alabama COVID19 Cases (U.S. Department of Housing and Urban Development)

`government.usgis_u_s_department_top2.get` · `GET /services/Alabama_COVID19_Cases/FeatureServer/0/query` · passed 3/3 live tests, ~108 ms

COVID-19 Cases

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
  "action": "government.usgis_u_s_department_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by U.S. Department of Housing and Urba…

`government.usgis_u_s_department_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~50 ms

Get rows from any data layer published by U.S. Department of Housing and Urban Development

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Alabama_Boundary"` |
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
  "action": "government.usgis_u_s_department_rows.get",
  "inputs": {
    "service": "Alabama_Boundary",
    "layer": 0,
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

- `/services`: failed live test: unstable response shape
- `/services/TEST_Join_Features_to_Alabama_COVID19_Cases_by_County_of_Residence/FeatureServer/0/query`: failed live test: site returned an error

