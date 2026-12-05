# Vero Beach GIS Division

Public records and map data published by Vero Beach GIS Division in the United States: AirportParcels, AirportApproachZones.

- **Category:** government
- **Website:** https://services1.arcgis.com/mK9abRqiJFkUgbPZ/arcgis/rest/services
- **API:** https://services1.arcgis.com/mK9abRqiJFkUgbPZ/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Vero Beach GIS Division

`government.usgis_vero_beach_gis_services.list` · `GET /services` · passed 3/3 live tests, ~158 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_vero_beach_gis_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### AirportParcels (Vero Beach GIS Division)

`government.usgis_vero_beach_gis_top1.get` · `GET /services/AirportParcels/FeatureServer/0/query` · passed 3/3 live tests, ~118 ms

City of Vero Beach airport parcels.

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
  "action": "government.usgis_vero_beach_gis_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### AirportApproachZones (Vero Beach GIS Division)

`government.usgis_vero_beach_gis_top2.get` · `GET /services/AirportApproachZones/FeatureServer/0/query` · passed 3/3 live tests, ~118 ms

AirportApproachZones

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
  "action": "government.usgis_vero_beach_gis_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Vero Beach GIS Division

`government.usgis_vero_beach_gis_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~32 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"AirportParcels"` |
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
  "action": "government.usgis_vero_beach_gis_rows.get",
  "inputs": {
    "service": "AirportParcels",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

