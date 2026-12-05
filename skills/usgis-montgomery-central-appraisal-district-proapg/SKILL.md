# Montgomery Central Appraisal District

Public records and map data published by Montgomery Central Appraisal District in the United States: USCB County Boundary, PublicPlaces public, TestingLocations public.

- **Category:** government
- **Website:** https://services1.arcgis.com/PRoAPGnMSUqvTrzq/arcgis/rest/services
- **API:** https://services1.arcgis.com/PRoAPGnMSUqvTrzq/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Montgomery Central Appraisal District

`government.usgis_montgomery_cen_services.list` · `GET /services` · passed 3/3 live tests, ~397 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_montgomery_cen_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### USCB County Boundary (Montgomery Central Appraisal District)

`government.usgis_montgomery_cen_top1.get` · `GET /services/CountyBoundary/FeatureServer/0/query` · passed 3/3 live tests, ~75 ms

This dataset provides boundary information for Montgomery County sourced from the US Census Bureau's TIGER/Line data. The county boundary delineates the geographic extent of Montgomery County, Texas.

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
  "action": "government.usgis_montgomery_cen_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### PublicPlaces public (Montgomery Central Appraisal District)

`government.usgis_montgomery_cen_top2.get` · `GET /services/PublicPlaces_public/FeatureServer/0/query` · passed 3/3 live tests, ~95 ms

A feature layer view used by the public to view information about government buildings and public gathering places.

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
  "action": "government.usgis_montgomery_cen_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### TestingLocations public (Montgomery Central Appraisal District)

`government.usgis_montgomery_cen_top3.get` · `GET /services/TestingLocations_public/FeatureServer/0/query` · passed 3/3 live tests, ~72 ms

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
  "action": "government.usgis_montgomery_cen_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Montgomery Central Appraisal District

`government.usgis_montgomery_cen_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~44 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"CountyBoundary"` |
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
  "action": "government.usgis_montgomery_cen_rows.get",
  "inputs": {
    "service": "CountyBoundary",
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

