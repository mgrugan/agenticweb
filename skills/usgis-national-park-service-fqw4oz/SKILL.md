# National Park Service

Public records and map data published by National Park Service in the United States: PCRTMPUpdate, Pinal Surface Management, ANZA TRAIL.

- **Category:** government
- **Website:** https://services8.arcgis.com/fqW4OZOL16y7Kl3a/arcgis/rest/services
- **API:** https://services8.arcgis.com/fqW4OZOL16y7Kl3a/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by National Park Service

`government.usgis_national_park_services.list` · `GET /services` · passed 3/3 live tests, ~207 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_national_park_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### PCRTMPUpdate (National Park Service)

`government.usgis_national_park_top1.get` · `GET /services/PCRTMPUpdate/FeatureServer/1/query` · passed 3/3 live tests, ~108 ms

PCRTMP - On-line Test 2022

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
  "action": "government.usgis_national_park_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by National Park Service

`government.usgis_national_park_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~277 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"PCRTMPUpdate"` |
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
  "action": "government.usgis_national_park_rows.get",
  "inputs": {
    "service": "PCRTMPUpdate",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services8.arcgis.com.

## Not used

- `/services/Pinal_Surface_Management/FeatureServer/0/query`: failed live test: site returned an error
- `/services/ANZA_TRAIL/FeatureServer/0/query`: failed live test: site returned an error

