# maps.lafayettela.gov

Public records and map data published by maps.lafayettela.gov in the United States: LCG Address Points, (REST) LCG Parish & City Boundaries, LCG HydroPolygons.

- **Category:** government
- **Website:** https://maps.lafayettela.gov/arcgis/rest/services
- **API:** https://maps.lafayettela.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by maps.lafayettela.gov

`government.usgis_maps_lafayette_services.list` · `GET /services` · passed 3/3 live tests, ~61 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_lafayette_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### LCG Address Points (maps.lafayettela.gov)

`government.usgis_maps_lafayette_top1.get` · `GET /services/BaseLayers/LCG_Address_Points/MapServer/0/query` · passed 3/3 live tests, ~85 ms

LCG Address Points, published by maps.lafayettela.gov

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
  "action": "government.usgis_maps_lafayette_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### (REST) LCG Parish & City Boundaries (maps.lafayettela.gov)

`government.usgis_maps_lafayette_top2.get` · `GET /services/BaseLayers/LCG_ParishCityBoundaries/FeatureServer/0/query` · passed 3/3 live tests, ~84 ms

AGOL Layer connecting to LCG.ParishCityBoundary- SDE Rest Service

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
  "action": "government.usgis_maps_lafayette_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### LCG HydroPolygons (maps.lafayettela.gov)

`government.usgis_maps_lafayette_top3.get` · `GET /services/BaseLayers/LCG_HydroPolygons/FeatureServer/0/query` · passed 3/3 live tests, ~80 ms

Polygon outlines of streams, rivers, coulees and lateral waterways within Lafayette Parish. This layer is maintained by Craig at PW.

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
  "action": "government.usgis_maps_lafayette_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps.lafayettela.gov.

