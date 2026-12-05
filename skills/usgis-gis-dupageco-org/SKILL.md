# Illinois State Water Survey

Public records and map data published by Illinois State Water Survey in the United States: ParcelsRealEstate, Parcels, DuPage TWI.

- **Category:** government
- **Website:** https://gis.dupageco.org/arcgis/rest/services
- **API:** https://gis.dupageco.org/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Illinois State Water Survey

`government.usgis_gis_dupageco_services.list` · `GET /services` · passed 3/3 live tests, ~88 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_dupageco_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### ParcelsRealEstate (Illinois State Water Survey)

`government.usgis_gis_dupageco_top1.get` · `GET /services/DuPage_County_IL/ParcelsWithRealEstateCC/FeatureServer/0/query` · passed 3/3 live tests, ~84 ms

Parcels Real Estate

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
  "action": "government.usgis_gis_dupageco_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Parcels (Illinois State Water Survey)

`government.usgis_gis_dupageco_top2.get` · `GET /services/DuPage_County_IL/ParcelsWithRealEstateCC/MapServer/0/query` · passed 3/3 live tests, ~77 ms

Parcels Real Estate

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
  "action": "government.usgis_gis_dupageco_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### DuPage TWI (Illinois State Water Survey)

`government.usgis_gis_dupageco_top3.get` · `GET /services/Stormwater/DuPage_TWI/MapServer/0/query` · passed 3/3 live tests, ~1166 ms

The TWI is a physically based index or indicator of the effect of local topography on runoff flow direction and accumulation. The index is a function of both the slope and the upstream contributing area. The computation of TWI is performed using both geographic information systems (GIS) and Python,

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
  "action": "government.usgis_gis_dupageco_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.dupageco.org.

