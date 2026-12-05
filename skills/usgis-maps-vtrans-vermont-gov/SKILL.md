# Vermont Agency of Transportation (VTrans) - Mapping Section

Public records and map data published by Vermont Agency of Transportation (VTrans) - Mapping Section in the United States: VT National Highway System (NHS), VT Pavement Condition Tenth Mile, VTrans ARAN Roadway Data - 2018.

- **Category:** government
- **Website:** https://maps.vtrans.vermont.gov/arcgis/rest/services
- **API:** https://maps.vtrans.vermont.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Vermont Agency of Transportation (VTr…

`government.usgis_maps_vtrans_ve_services.list` · `GET /services` · passed 3/3 live tests, ~45 ms

List the map data services published by Vermont Agency of Transportation (VTrans) - Mapping Section

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_vtrans_ve_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### VT National Highway System (NHS) (Vermont Agency of Transportation (VTrans) -…

`government.usgis_maps_vtrans_ve_top1.get` · `GET /services/Master/General/FeatureServer/16/query` · passed 3/3 live tests, ~92 ms

VT National Highway System (NHS), published by Vermont Agency of Transportation (VTrans) - Mapping Section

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
  "action": "government.usgis_maps_vtrans_ve_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### VT Pavement Condition Tenth Mile (Vermont Agency of Transportation (VTrans) -…

`government.usgis_maps_vtrans_ve_top2.get` · `GET /services/Master/AMP/FeatureServer/5/query` · passed 3/3 live tests, ~224 ms

Pavement Condition Tenth Mile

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
  "action": "government.usgis_maps_vtrans_ve_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### VTrans ARAN Roadway Data - 2018 (Vermont Agency of Transportation (VTrans) - …

`government.usgis_maps_vtrans_ve_top3.get` · `GET /services/Master/vtrans/FeatureServer/0/query` · passed 3/3 live tests, ~190 ms

VTrans ARAN Roadway Data - 2018, published by Vermont Agency of Transportation (VTrans) - Mapping Section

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
  "action": "government.usgis_maps_vtrans_ve_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps.vtrans.vermont.gov.

