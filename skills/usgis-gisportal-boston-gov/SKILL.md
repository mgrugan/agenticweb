# gisportal.boston.gov

Public records and map data published by gisportal.boston.gov in the United States: Open Space, Public Schools, PROPERTY ASSESSMENT PARCEL JOIN FY26.

- **Category:** government
- **Website:** https://gisportal.boston.gov/arcgis/rest/services
- **API:** https://gisportal.boston.gov/arcgis/rest
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gisportal.boston.gov

`government.usgis_gisportal_bost_services.list` · `GET /services` · passed 3/3 live tests, ~712 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gisportal_bost_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Open Space (gisportal.boston.gov)

`government.usgis_gisportal_bost_top1.get` · `GET /services/BaseServices/Open_Space_Public/MapServer/0/query` · passed 3/3 live tests, ~423 ms

Open spaces of conservation and recreation interest in Boston, Massachusetts, USA, regardless of ownership.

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
  "action": "government.usgis_gisportal_bost_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Public Schools (gisportal.boston.gov)

`government.usgis_gisportal_bost_top2.get` · `GET /services/Education/OpenData/MapServer/0/query` · passed 3/3 live tests, ~578 ms

Public Schools, published by gisportal.boston.gov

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
  "action": "government.usgis_gisportal_bost_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### PROPERTY ASSESSMENT PARCEL JOIN FY26 (gisportal.boston.gov)

`government.usgis_gisportal_bost_top3.get` · `GET /services/Assessing/PROPERTY_ASSESSMENT_PARCEL_JOIN_FY26/FeatureServer/0/query` · passed 3/3 live tests, ~147 ms

Property Assessment data (from https://data.boston.gov/dataset/property-assessment) joined with FY26 parcel polygons, on GIS_ID=MAP_PAR_ID.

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
  "action": "government.usgis_gisportal_bost_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gisportal.boston.gov.
Publishes llms.txt.

