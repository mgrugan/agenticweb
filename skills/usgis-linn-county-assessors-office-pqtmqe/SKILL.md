# Linn County Assessors Office

Public records and map data published by Linn County Assessors Office in the United States: Linn County Boundary Line, Shelters, Linn Damage Assessment 2020 3.

- **Category:** government
- **Website:** https://services9.arcgis.com/PqtMqei1mqyJiBzd/arcgis/rest/services
- **API:** https://services9.arcgis.com/PqtMqei1mqyJiBzd/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Linn County Assessors Office

`government.usgis_linn_county_as_services.list` · `GET /services` · passed 3/3 live tests, ~162 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_linn_county_as_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Shelters (Linn County Assessors Office)

`government.usgis_linn_county_as_top2.get` · `GET /services/Shelters/FeatureServer/0/query` · passed 3/3 live tests, ~99 ms

Shelters for residents under level 3 evacuation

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
  "action": "government.usgis_linn_county_as_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Linn Damage Assessment 2020 3 (Linn County Assessors Office)

`government.usgis_linn_county_as_top3.get` · `GET /services/Linn_Damage_Assessment_2020_3/FeatureServer/0/query` · passed 3/3 live tests, ~159 ms

Linn County Fire Damage Assessment 2020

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
  "action": "government.usgis_linn_county_as_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services9.arcgis.com.

## Not used

- `/services/Linn_County_Boundary_Line/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

