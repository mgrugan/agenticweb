# MassDevelopment - Devens' Engineering Department

Public records and map data published by MassDevelopment - Devens' Engineering Department in the United States: DEC OpenGov Permitting WebMap WFL1, Boundary, Tax Parcels.

- **Category:** government
- **Website:** https://services8.arcgis.com/fmVOMrvu25KcUX35/arcgis/rest/services
- **API:** https://services8.arcgis.com/fmVOMrvu25KcUX35/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by MassDevelopment - Devens' Engineering…

`government.usgis_massdevelopmen_services.list` · `GET /services` · passed 3/3 live tests, ~121 ms

List the map data services published by MassDevelopment - Devens' Engineering Department

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_massdevelopmen_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### DEC OpenGov Permitting WebMap WFL1 (MassDevelopment - Devens' Engineering Dep…

`government.usgis_massdevelopmen_top1.get` · `GET /services/DEC_OpenGov_Permitting_WebMap_WFL1/FeatureServer/10/query` · passed 3/3 live tests, ~698 ms

Feature service for OpenGov permitting platform, commissioned by the DEC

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
  "action": "government.usgis_massdevelopmen_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by MassDevelopment - Devens' Engineeri…

`government.usgis_massdevelopmen_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~36 ms

Get rows from any data layer published by MassDevelopment - Devens' Engineering Department

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"DEC_OpenGov_Permitting_WebMap_WFL1"` |
| `layer` | yes | integer | `10` |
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
  "action": "government.usgis_massdevelopmen_rows.get",
  "inputs": {
    "service": "DEC_OpenGov_Permitting_WebMap_WFL1",
    "layer": 10,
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

- `/services/Boundary/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Tax_Parcels/FeatureServer/0/query`: failed live test: site returned an error

