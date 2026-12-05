# University of Richmond's Digital Scholarship Lab.

Public records and map data published by University of Richmond's Digital Scholarship Lab. in the United States: boston heat analysis gdb, Home Owners Loan Corporation HOLC Neighborhood Redlining Grade.

- **Category:** government
- **Website:** https://services6.arcgis.com/LMKDj4cjQomUeIOg/arcgis/rest/services
- **API:** https://services6.arcgis.com/LMKDj4cjQomUeIOg/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by University of Richmond's Digital Scho…

`government.usgis_university_of_services.list` · `GET /services` · passed 3/3 live tests, ~145 ms

List the map data services published by University of Richmond's Digital Scholarship Lab.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_university_of_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Home Owners Loan Corporation HOLC Neighborhood Redlining Grade (University of…

`government.usgis_university_of_top2.get` · `GET /services/Home_Owners__Loan_Corporation__HOLC__Neighborhood_Redlining_Grade/FeatureServer/0/query` · passed 3/3 live tests, ~103 ms

This map contains of the Home Owners' Loan Corporation (HOLC)'s historical redlining grade includes 7,148 neighborhoods spanning 143 cities across the continental United States. Opens in Sacramento, CA.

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
  "action": "government.usgis_university_of_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

## Not used

- `/services/boston_heat_analysis_gdb/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

