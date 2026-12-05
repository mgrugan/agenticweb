# Sauk County Land Information/GIS

Public records and map data published by Sauk County Land Information/GIS in the United States: RoadClosures, IncidentArea.

- **Category:** government
- **Website:** https://services.arcgis.com/iwDlR6c2PKIpwnf7/arcgis/rest/services
- **API:** https://services.arcgis.com/iwDlR6c2PKIpwnf7/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Sauk County Land Information/GIS

`government.usgis_sauk_county_la_services.list` · `GET /services` · passed 3/3 live tests, ~191 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_sauk_county_la_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### RoadClosures (Sauk County Land Information/GIS)

`government.usgis_sauk_county_la_top1.get` · `GET /services/RoadClosures/FeatureServer/0/query` · passed 3/3 live tests, ~238 ms

Current and planned road blocks, road closures with location affected, and detour routes.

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
  "action": "government.usgis_sauk_county_la_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### IncidentArea (Sauk County Land Information/GIS)

`government.usgis_sauk_county_la_top2.get` · `GET /services/IncidentArea/FeatureServer/0/query` · passed 3/3 live tests, ~214 ms

Incident Area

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
  "action": "government.usgis_sauk_county_la_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Sauk County Land Information/GIS

`government.usgis_sauk_county_la_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~110 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"RoadClosures"` |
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
  "action": "government.usgis_sauk_county_la_rows.get",
  "inputs": {
    "service": "RoadClosures",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

