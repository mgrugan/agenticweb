# Mason County PUD No. 3

Public records and map data published by Mason County PUD No. 3 in the United States: HUD, Gateways.

- **Category:** government
- **Website:** https://services7.arcgis.com/nBmJEsokSvCTCz62/arcgis/rest/services
- **API:** https://services7.arcgis.com/nBmJEsokSvCTCz62/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Mason County PUD No. 3

`government.usgis_mason_county_p_services.list` · `GET /services` · passed 3/3 live tests, ~142 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_mason_county_p_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### HUD (Mason County PUD No. 3)

`government.usgis_mason_county_p_top1.get` · `GET /services/HUD/FeatureServer/0/query` · passed 3/3 live tests, ~206 ms

This service is used to collect HUD Points and Lines in the field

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
  "action": "government.usgis_mason_county_p_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Gateways (Mason County PUD No. 3)

`government.usgis_mason_county_p_top2.get` · `GET /services/Gateways/FeatureServer/0/query` · passed 3/3 live tests, ~102 ms

Gateways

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
  "action": "government.usgis_mason_county_p_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Mason County PUD No. 3

`government.usgis_mason_county_p_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~135 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"HUD"` |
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
  "action": "government.usgis_mason_county_p_rows.get",
  "inputs": {
    "service": "HUD",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services7.arcgis.com.

