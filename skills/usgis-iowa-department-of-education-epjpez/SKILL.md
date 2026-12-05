# Iowa Department of Education

Public records and map data published by Iowa Department of Education in the United States: Northwood Hydrants 2019, School Districts.

- **Category:** government
- **Website:** https://services1.arcgis.com/epJpEz2FcdYx0gbR/arcgis/rest/services
- **API:** https://services1.arcgis.com/epJpEz2FcdYx0gbR/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Iowa Department of Education

`government.usgis_iowa_departmen_services.list` · `GET /services` · passed 3/3 live tests, ~128 ms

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

### School Districts (Iowa Department of Education)

`government.usgis_iowa_departmen_top2.get` · `GET /services/School_Districts/FeatureServer/0/query` · passed 3/3 live tests, ~108 ms

2023-2024 Iowa School Districts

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

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

## Not used

- `/services/Northwood_Hydrants_2019/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

