# Burlington County Department of Information Technology

Public records and map data published by Burlington County Department of Information Technology in the United States: TestingLocations public, Burlington Roads Municipalities2, County Facilities public.

- **Category:** government
- **Website:** https://services1.arcgis.com/X3dmaNvzWUnemDAc/arcgis/rest/services
- **API:** https://services1.arcgis.com/X3dmaNvzWUnemDAc/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### TestingLocations public (Burlington County Department of Information Technology)

`government.usgis_burlington_cou_top1.get` · `GET /services/TestingLocations_public/FeatureServer/0/query` · passed 3/3 live tests, ~140 ms

A feature layer view used by the public to view information about COVID-19 testing locations.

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
  "action": "government.usgis_burlington_cou_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Burlington Roads Municipalities2 (Burlington County Department of Information…

`government.usgis_burlington_cou_top2.get` · `GET /services/Burlington_Roads_Municipalities2/FeatureServer/1/query` · passed 3/3 live tests, ~84 ms

This map service contains roads and municipal boundaries for Burlington County, NJ for use in web maps.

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
  "action": "government.usgis_burlington_cou_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### County Facilities public (Burlington County Department of Information Technol…

`government.usgis_burlington_cou_top3.get` · `GET /services/County_Facilities_public/FeatureServer/0/query` · passed 3/3 live tests, ~108 ms

This service contains the Highway maintenance building, and main county buildings & properties for the County of Burlington, NJ.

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
  "action": "government.usgis_burlington_cou_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Burlington County Department of Inf…

`government.usgis_burlington_cou_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~122 ms

Get rows from any data layer published by Burlington County Department of Information Technology

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"TestingLocations_public"` |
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
  "action": "government.usgis_burlington_cou_rows.get",
  "inputs": {
    "service": "TestingLocations_public",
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

