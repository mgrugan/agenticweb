# Vermont Department of Public Service

Public records and map data published by Vermont Department of Public Service in the United States: Fiber Routes 2019, VT Data - Fiber Routes 2019.

- **Category:** government
- **Website:** https://maps.vcgi.vermont.gov/arcgis/rest/services
- **API:** https://maps.vcgi.vermont.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Vermont Department of Public Service

`government.usgis_maps_vcgi_verm_services.list` · `GET /services` · passed 3/3 live tests, ~36 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_vcgi_verm_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Fiber Routes 2019 (Vermont Department of Public Service)

`government.usgis_maps_vcgi_verm_top1.get` · `GET /services/PSD_services/PSD_Published_Layers/MapServer/2/query` · passed 3/3 live tests, ~41 ms

Fiber Routes 2019, published by Vermont Department of Public Service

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
  "action": "government.usgis_maps_vcgi_verm_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### VT Data - Fiber Routes 2019 (Vermont Department of Public Service)

`government.usgis_maps_vcgi_verm_top2.get` · `GET /services/PSD_services/OPENDATA_PSD_LAYERS_SP_NOCACHE_v1/MapServer/7/query` · passed 3/3 live tests, ~36 ms

Routes of fiber to the home (FTTH) service providers in Vermont.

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
  "action": "government.usgis_maps_vcgi_verm_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps.vcgi.vermont.gov.

