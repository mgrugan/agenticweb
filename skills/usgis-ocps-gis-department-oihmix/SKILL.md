# OCPS GIS department

Public records and map data published by OCPS GIS department in the United States: School Locator 1819 final, School Locator1920 merged sorted, School Locator 2223 preliminary.

- **Category:** government
- **Website:** https://services1.arcgis.com/OIHmIXKmWvkweUZp/arcgis/rest/services
- **API:** https://services1.arcgis.com/OIHmIXKmWvkweUZp/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### School Locator 1819 final (OCPS GIS department)

`government.usgis_ocps_gis_depar_top1.get` · `GET /services/School_Locator_1819_final/FeatureServer/0/query` · passed 3/3 live tests, ~171 ms

FindMySchool1819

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
  "action": "government.usgis_ocps_gis_depar_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### School Locator1920 merged sorted (OCPS GIS department)

`government.usgis_ocps_gis_depar_top2.get` · `GET /services/School_Locator1920_merged_sorted/FeatureServer/0/query` · passed 3/3 live tests, ~157 ms

FindaSchool_All_Zones1920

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
  "action": "government.usgis_ocps_gis_depar_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### School Locator 2223 preliminary (OCPS GIS department)

`government.usgis_ocps_gis_depar_top3.get` · `GET /services/School_Locator_2223_preliminary/FeatureServer/0/query` · passed 3/3 live tests, ~111 ms

School_Locator_2223_update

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
  "action": "government.usgis_ocps_gis_depar_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by OCPS GIS department

`government.usgis_ocps_gis_depar_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~177 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"School_Locator_1819_final"` |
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
  "action": "government.usgis_ocps_gis_depar_rows.get",
  "inputs": {
    "service": "School_Locator_1819_final",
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

