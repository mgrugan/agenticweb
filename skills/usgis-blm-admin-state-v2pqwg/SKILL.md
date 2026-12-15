# BLM Admin State

Public records and map data published by BLM Admin State in the United States: GA Wetlands, Arizona Centroids Final, Yuma County Arizona WFL1.

- **Category:** government
- **Website:** https://services2.arcgis.com/V2PQwgZMTFfgM0Xu/arcgis/rest/services
- **API:** https://services2.arcgis.com/V2PQwgZMTFfgM0Xu/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### GA Wetlands (BLM Admin State)

`government.usgis_blm_admin_stat_top1.get` · `GET /services/GA_Wetlands/FeatureServer/1/query` · passed 3/3 live tests, ~66 ms

The present goal of the Service is to provide the citizens of the United States and its Trust Territories with current geospatially referenced information on the status, extent, characteristics and functions of wetlands, riparian, deepwater and related aquatic habitats in priority areas to promote t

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
  "action": "government.usgis_blm_admin_stat_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Arizona Centroids Final (BLM Admin State)

`government.usgis_blm_admin_stat_top2.get` · `GET /services/Arizona_Centroids_Final/FeatureServer/0/query` · passed 3/3 live tests, ~68 ms

Centroids in AZ parks.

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
  "action": "government.usgis_blm_admin_stat_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Yuma County Arizona WFL1 (BLM Admin State)

`government.usgis_blm_admin_stat_top3.get` · `GET /services/Yuma_County__Arizona_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~70 ms

Percent of Persons 25 Years or Older with a Bachelor's Degree or Higher Ben Wheeler GEOG 2804 HW #12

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
  "action": "government.usgis_blm_admin_stat_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by BLM Admin State

`government.usgis_blm_admin_stat_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~49 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"GA_Wetlands"` |
| `layer` | yes | integer | `1` |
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
  "action": "government.usgis_blm_admin_stat_rows.get",
  "inputs": {
    "service": "GA_Wetlands",
    "layer": 1,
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

- `/services`: failed live test: response exceeds 1000000 bytes

