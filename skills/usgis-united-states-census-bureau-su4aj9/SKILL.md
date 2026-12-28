# United States Census Bureau

Public records and map data published by United States Census Bureau in the United States: Permits Premium, Appraiser Building Permits view, Kansas Counties.

- **Category:** government
- **Website:** https://services5.arcgis.com/SU4Aj97XUNDcwkDb/arcgis/rest/services
- **API:** https://services5.arcgis.com/SU4Aj97XUNDcwkDb/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by United States Census Bureau

`government.usgis_united_states_services.list` · `GET /services` · passed 3/3 live tests, ~283 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_united_states_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Permits Premium (United States Census Bureau)

`government.usgis_united_states_top1.get` · `GET /services/Permits_Premium/FeatureServer/0/query` · passed 3/3 live tests, ~51 ms

This feature service contains information about building permits issued by Butler County Kansas. It includes the location, status, type, and other details for each permit.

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
  "action": "government.usgis_united_states_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Appraiser Building Permits view (United States Census Bureau)

`government.usgis_united_states_top2.get` · `GET /services/Appraiser_Building_Permits_view/FeatureServer/0/query` · passed 3/3 live tests, ~52 ms

This feature service contains information about building permits issued by Butler County Kansas. It includes the location, status, type, and other details for each permit.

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
  "action": "government.usgis_united_states_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Kansas Counties (United States Census Bureau)

`government.usgis_united_states_top3.get` · `GET /services/Kansas_Counties/FeatureServer/0/query` · passed 3/3 live tests, ~43 ms

Counties exported for Kansas from the 2022 TIGER/Line with Selected Demographic and Economic Data projected to NAD_1983_StatePlane_Kansas_South_FIPS_1502_Feet.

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
  "action": "government.usgis_united_states_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by United States Census Bureau

`government.usgis_united_states_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~63 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Permits_Premium"` |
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
  "action": "government.usgis_united_states_rows.get",
  "inputs": {
    "service": "Permits_Premium",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

