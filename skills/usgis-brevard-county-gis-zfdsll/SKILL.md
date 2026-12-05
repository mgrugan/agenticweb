# Brevard County GIS

Public records and map data published by Brevard County GIS in the United States: Muck2024, Brevard County Coastal Lines, Daytime Larval Treatment (VIEW).

- **Category:** government
- **Website:** https://services2.arcgis.com/zfDSLldsAGQfwUz9/arcgis/rest/services
- **API:** https://services2.arcgis.com/zfDSLldsAGQfwUz9/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Brevard County GIS

`government.usgis_brevard_county_services.list` · `GET /services` · passed 3/3 live tests, ~927 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_brevard_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Brevard County Coastal Lines (Brevard County GIS)

`government.usgis_brevard_county_top2.get` · `GET /services/Brevard_Coastal_Lines/FeatureServer/0/query` · passed 3/3 live tests, ~154 ms

Coastal line layers for Brevard County, Florida, including erosion control lines, a county coastal setback line, and Florida coastal construction control lines from 1981 and 1986.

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
  "action": "government.usgis_brevard_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Daytime Larval Treatment (VIEW) (Brevard County GIS)

`government.usgis_brevard_county_top3.get` · `GET /services/Daytime_Larval_Treatment_View/FeatureServer/0/query` · passed 3/3 live tests, ~152 ms

This hosted view provides Daytime Larval Treatment methods used in mosquito control operations, including aerial, ground or watercraft, and fish stocking methods.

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
  "action": "government.usgis_brevard_county_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

## Not used

- `/services/Muck2024/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

