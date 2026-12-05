# UALR GIS Applications Laboratory & Arkansas Fire Pension Review Board

Public records and map data published by UALR GIS Applications Laboratory & Arkansas Fire Pension Review Board in the United States: feccCityLimits, FireDistricts.

- **Category:** government
- **Website:** https://services6.arcgis.com/0IxqxcQ3RuIhCk9w/arcgis/rest/services
- **API:** https://services6.arcgis.com/0IxqxcQ3RuIhCk9w/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by UALR GIS Applications Laboratory & Ar…

`government.usgis_ualr_gis_appli_services.list` · `GET /services` · passed 3/3 live tests, ~164 ms

List the map data services published by UALR GIS Applications Laboratory & Arkansas Fire Pension Review Board

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_ualr_gis_appli_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### FeccCityLimits (UALR GIS Applications Laboratory & Arkansas Fire Pension Revi…

`government.usgis_ualr_gis_appli_top1.get` · `GET /services/feccCityLimits/FeatureServer/0/query` · passed 3/3 live tests, ~79 ms

FECC City Limits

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
  "action": "government.usgis_ualr_gis_appli_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### FireDistricts (UALR GIS Applications Laboratory & Arkansas Fire Pension Revie…

`government.usgis_ualr_gis_appli_top2.get` · `GET /services/FireDistricts/FeatureServer/0/query` · passed 3/3 live tests, ~111 ms

The data set was created to aid the Arkansas Fire Pension Review Board in determining turn back funds to the fire districts that participate in a pension plan.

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
  "action": "government.usgis_ualr_gis_appli_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by UALR GIS Applications Laboratory & …

`government.usgis_ualr_gis_appli_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~48 ms

Get rows from any data layer published by UALR GIS Applications Laboratory & Arkansas Fire Pension Review Board

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"feccCityLimits"` |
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
  "action": "government.usgis_ualr_gis_appli_rows.get",
  "inputs": {
    "service": "feccCityLimits",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

