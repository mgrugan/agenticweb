# Summit County Utah GIS

Public records and map data published by Summit County Utah GIS in the United States: AddressPoints 24 12, AgProtection, Zoning Service.

- **Category:** government
- **Website:** https://services2.arcgis.com/gyfpgFh2Wj2gglYD/arcgis/rest/services
- **API:** https://services2.arcgis.com/gyfpgFh2Wj2gglYD/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Summit County Utah GIS

`government.usgis_summit_county_services.list` · `GET /services` · passed 3/3 live tests, ~863 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_summit_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### AddressPoints 24 12 (Summit County Utah GIS)

`government.usgis_summit_county_top1.get` · `GET /services/AddressPoints_24_12/FeatureServer/0/query` · passed 3/3 live tests, ~66 ms

Address points in Summit County, Utah - updated 11/9/2026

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
  "action": "government.usgis_summit_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### AgProtection (Summit County Utah GIS)

`government.usgis_summit_county_top2.get` · `GET /services/AgProtection/FeatureServer/0/query` · passed 3/3 live tests, ~78 ms

Eastern Summit County agricultural protection parcels. Updated 4/26/2021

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
  "action": "government.usgis_summit_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Zoning Service (Summit County Utah GIS)

`government.usgis_summit_county_top3.get` · `GET /services/Zoning_Service/FeatureServer/0/query` · passed 3/3 live tests, ~73 ms

Zoning layers for Summit County, Utah - Updated on 11/13/2025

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
  "action": "government.usgis_summit_county_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Summit County Utah GIS

`government.usgis_summit_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~9 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"AddressPoints_24_12"` |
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
  "action": "government.usgis_summit_county_rows.get",
  "inputs": {
    "service": "AddressPoints_24_12",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

