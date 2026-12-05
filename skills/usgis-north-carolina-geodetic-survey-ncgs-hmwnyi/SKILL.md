# North Carolina Geodetic Survey (NCGS)

Public records and map data published by North Carolina Geodetic Survey (NCGS) in the United States: New York WFL1, Arts Organizations and BIPOC Population in New York County NY WFL1, Choropleth HousingUnits Gray WFL1.

- **Category:** government
- **Website:** https://services1.arcgis.com/HmwnYiJTBZ4UkySc/arcgis/rest/services
- **API:** https://services1.arcgis.com/HmwnYiJTBZ4UkySc/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### New York WFL1 (North Carolina Geodetic Survey (NCGS))

`government.usgis_north_carolina_top1.get` · `GET /services/New_York_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~109 ms

New York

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
  "action": "government.usgis_north_carolina_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Arts Organizations and BIPOC Population in New York County NY WFL1 (North Car…

`government.usgis_north_carolina_top2.get` · `GET /services/Arts_Organizations_and_BIPOC_Population_in_New_York_County__NY_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~83 ms

Arts Organizations and BIPOC Population in New York County, NY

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
  "action": "government.usgis_north_carolina_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Choropleth HousingUnits Gray WFL1 (North Carolina Geodetic Survey (NCGS))

`government.usgis_north_carolina_top3.get` · `GET /services/Choropleth_HousingUnits_Gray_WFL1/FeatureServer/1/query` · passed 3/3 live tests, ~77 ms

Housing Units Characteristics by Neighborhood in Pittsburgh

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
  "action": "government.usgis_north_carolina_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by North Carolina Geodetic Survey (NCGS)

`government.usgis_north_carolina_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~75 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"New_York_WFL1"` |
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
  "action": "government.usgis_north_carolina_rows.get",
  "inputs": {
    "service": "New_York_WFL1",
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

- `/services`: failed live test: response exceeds 1000000 bytes

