# Office of the Harris County Attorney

Public records and map data published by Office of the Harris County Attorney in the United States: Harris County Area, Precincts, Vision Zero 2024.

- **Category:** government
- **Website:** https://services1.arcgis.com/OImLQdU7zMzQwfGD/arcgis/rest/services
- **API:** https://services1.arcgis.com/OImLQdU7zMzQwfGD/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Office of the Harris County Attorney

`government.usgis_office_of_the_services.list` · `GET /services` · passed 3/3 live tests, ~146 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_office_of_the_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Precincts (Office of the Harris County Attorney)

`government.usgis_office_of_the_top2.get` · `GET /services/DARE_Precincts/FeatureServer/11/query` · passed 3/3 live tests, ~174 ms

Current, court approved, official commissioner precincts for Harris County TX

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
  "action": "government.usgis_office_of_the_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Vision Zero 2024 (Office of the Harris County Attorney)

`government.usgis_office_of_the_top3.get` · `GET /services/Vision_Zero_2024/FeatureServer/0/query` · passed 3/3 live tests, ~121 ms

Vision Zero crash data (2019*2024) for use in dashboard. Analyzed and produced by OCE Planning group and used by OCE GIS group in web map and dashboard on AGO. Reprocessed, final files first added 12/16/25. Added more contributing factor data on 5/5/26, processed from planning group. On 12/1/26, add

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
  "action": "government.usgis_office_of_the_top3.get",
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

- `/services/Harris_County_Area/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

