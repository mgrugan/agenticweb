# NYS Office of Information Technology Services GIS Program Office (GPO)

Public records and map data published by NYS Office of Information Technology Services GIS Program Office (GPO) in the United States: ACS Race and Hispanic Origin Tract 2024, BoundaryLinesforMunis, 2025 to 2030 Transportation Improvement Program.

- **Category:** government
- **Website:** https://services1.arcgis.com/xorYnnD8F76IMgFJ/arcgis/rest/services
- **API:** https://services1.arcgis.com/xorYnnD8F76IMgFJ/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by NYS Office of Information Technology …

`government.usgis_nys_office_of_services.list` · `GET /services` · passed 3/3 live tests, ~122 ms

List the map data services published by NYS Office of Information Technology Services GIS Program Office (GPO)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_nys_office_of_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### 2025 to 2030 Transportation Improvement Program (NYS Office of Information Te…

`government.usgis_nys_office_of_top3.get` · `GET /services/2025_to_2030_Transportation_Improvement_Program/FeatureServer/11/query` · passed 3/3 live tests, ~100 ms

This map displays TIP (Transportation Improvement Program) projects in the Capital Region Transportation Council (CRTC) MPO Planning area. The 2025 - 2030 TIP covers the five-year period from October 1, 2025 to September 30, 2030.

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
  "action": "government.usgis_nys_office_of_top3.get",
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

- `/services/ACS_RaceandHispanicOriginTract_20_24/FeatureServer/0/query`: failed live test: site returned an error
- `/services/BoundaryLinesforMunis/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

