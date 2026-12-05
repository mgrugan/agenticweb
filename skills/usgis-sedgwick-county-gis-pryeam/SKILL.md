# Sedgwick County GIS

Public records and map data published by Sedgwick County GIS in the United States: Maize Subdivisions LSLI, Maize City Limits, PermitStatus2024-2025.

- **Category:** government
- **Website:** https://services3.arcgis.com/PRyeAMTgQS8gkd0F/arcgis/rest/services
- **API:** https://services3.arcgis.com/PRyeAMTgQS8gkd0F/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Sedgwick County GIS

`government.usgis_sedgwick_count_services.list` · `GET /services` · passed 3/3 live tests, ~145 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_sedgwick_count_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### PermitStatus2024-2025 (Sedgwick County GIS)

`government.usgis_sedgwick_count_top3.get` · `GET /services/PermitStatus2024view/FeatureServer/0/query` · passed 3/3 live tests, ~77 ms

County-wide property ownerhip parcel and lot-block boundaries. Includes original platted lot lines. Coverage is an aggregation of the section-wide parcel-lot-block covers. Primary attributes include Parcel IDS (Control, Key, and PIN), platted lot and block numbers, County Clerk subdivision code, cal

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
  "action": "government.usgis_sedgwick_count_top3.get",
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

- `/services/scplat_a/FeatureServer/0/query`: failed live test: site returned an error
- `/services/MaizeCityLimits_ExportFeatures/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

