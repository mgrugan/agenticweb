# FEMA

Public records and map data published by FEMA in the United States: EnerGovLayers WebMercator Public, Floodplain WebMercator.

- **Category:** government
- **Website:** https://services5.arcgis.com/vwNkSCPYyA8kVRT7/arcgis/rest/services
- **API:** https://services5.arcgis.com/vwNkSCPYyA8kVRT7/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by FEMA

`government.usgis_fema_vwnksc_services.list` · `GET /services` · passed 3/3 live tests, ~171 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_fema_vwnksc_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### EnerGovLayers WebMercator Public (FEMA)

`government.usgis_fema_vwnksc_top1.get` · `GET /services/EnerGovLayers_WebMercator_Public/FeatureServer/0/query` · passed 3/3 live tests, ~145 ms

EnerGovLayers WebMercator Public, published by FEMA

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
  "action": "government.usgis_fema_vwnksc_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Floodplain WebMercator (FEMA)

`government.usgis_fema_vwnksc_top2.get` · `GET /services/Floodplain_WebMercator/FeatureServer/0/query` · passed 3/3 live tests, ~735 ms

2012 FEMA Flood Risk Data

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
  "action": "government.usgis_fema_vwnksc_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by FEMA

`government.usgis_fema_vwnksc_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~44 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"EnerGovLayers_WebMercator_Public"` |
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
  "action": "government.usgis_fema_vwnksc_rows.get",
  "inputs": {
    "service": "EnerGovLayers_WebMercator_Public",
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

