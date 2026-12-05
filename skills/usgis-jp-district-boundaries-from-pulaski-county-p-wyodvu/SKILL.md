# JP District Boundaries from Pulaski County Planning

Public records and map data published by JP District Boundaries from Pulaski County Planning in the United States: Pulaski Taxing Districts, PARCEL Anno, JPDistricts.

- **Category:** government
- **Website:** https://services1.arcgis.com/wyoDVuo3QgawYe6R/arcgis/rest/services
- **API:** https://services1.arcgis.com/wyoDVuo3QgawYe6R/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### PARCEL Anno (JP District Boundaries from Pulaski County Planning)

`government.usgis_jp_district_bo_top2.get` · `GET /services/PARCEL_Anno/FeatureServer/0/query` · passed 3/3 live tests, ~113 ms

PARCEL Anno, published by JP District Boundaries from Pulaski County Planning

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
  "action": "government.usgis_jp_district_bo_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### JPDistricts (JP District Boundaries from Pulaski County Planning)

`government.usgis_jp_district_bo_top3.get` · `GET /services/JPDistricts/FeatureServer/0/query` · passed 3/3 live tests, ~195 ms

JP Distrcit Boundaries of Pulaski County, Arkansas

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
  "action": "government.usgis_jp_district_bo_top3.get",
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

- `/services`: failed live test: unstable response shape
- `/services/Pulaski_Taxing_Districts/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

