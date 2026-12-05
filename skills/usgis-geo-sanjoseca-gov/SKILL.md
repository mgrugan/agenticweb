# City of San Jose

Public records and map data published by City of San Jose in the United States: Parks Master, Small Cell.

- **Category:** government
- **Website:** https://geo.sanjoseca.gov/server/rest/services
- **API:** https://geo.sanjoseca.gov/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of San Jose

`government.usgis_geo_sanjoseca_services.list` · `GET /services` · passed 3/3 live tests, ~71 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_geo_sanjoseca_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Parks Master (City of San Jose)

`government.usgis_geo_sanjoseca_top1.get` · `GET /services/PRNS/PRN_BasemapService/MapServer/27/query` · passed 3/3 live tests, ~191 ms

Parks Master Layer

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
  "action": "government.usgis_geo_sanjoseca_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Small Cell (City of San Jose)

`government.usgis_geo_sanjoseca_top2.get` · `GET /services/OPN/OPN_OpenDataService/MapServer/126/query` · passed 3/3 live tests, ~67 ms

Small Cell, published by City of San Jose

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
  "action": "government.usgis_geo_sanjoseca_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://geo.sanjoseca.gov.

