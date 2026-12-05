# Florence County and City of Florence

Public records and map data published by Florence County and City of Florence in the United States: TransporationService, DistrictOverlayMap, Vacant Properties.

- **Category:** government
- **Website:** https://services1.arcgis.com/40L6yX6OtdCifNez/arcgis/rest/services
- **API:** https://services1.arcgis.com/40L6yX6OtdCifNez/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Florence County and City of Florence

`government.usgis_florence_count_services.list` · `GET /services` · passed 3/3 live tests, ~117 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_florence_count_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### TransporationService (Florence County and City of Florence)

`government.usgis_florence_count_top1.get` · `GET /services/TransporationService/FeatureServer/0/query` · passed 3/3 live tests, ~103 ms

Transportation lines in City and Surrounding County of Florence Area, South Carolina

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
  "action": "government.usgis_florence_count_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### DistrictOverlayMap (Florence County and City of Florence)

`government.usgis_florence_count_top2.get` · `GET /services/DistrictOverlayMap/FeatureServer/1/query` · passed 3/3 live tests, ~93 ms

Overlay Districts for the City of Florence, South Carolina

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
  "action": "government.usgis_florence_count_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Florence County and City of Florence

`government.usgis_florence_count_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~95 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"TransporationService"` |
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
  "action": "government.usgis_florence_count_rows.get",
  "inputs": {
    "service": "TransporationService",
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

- `/services/Vacant_Properties/FeatureServer/0/query`: failed live test: site returned an error

