# City of Lansing

Public records and map data published by City of Lansing in the United States: Flood Zones, LansingTaxParcels, Wards.

- **Category:** government
- **Website:** https://services1.arcgis.com/pNPbgWy7hpfFGWoZ/arcgis/rest/services
- **API:** https://services1.arcgis.com/pNPbgWy7hpfFGWoZ/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Lansing

`government.usgis_city_of_lansin_services.list` · `GET /services` · passed 3/3 live tests, ~289 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_lansin_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Flood Zones (City of Lansing)

`government.usgis_city_of_lansin_top1.get` · `GET /services/Flood_Zones/FeatureServer/0/query` · passed 3/3 live tests, ~99 ms

1% Chance Flood areas of Lansing, MI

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
  "action": "government.usgis_city_of_lansin_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### LansingTaxParcels (City of Lansing)

`government.usgis_city_of_lansin_top2.get` · `GET /services/LansingTaxParcels/FeatureServer/1/query` · passed 3/3 live tests, ~82 ms

Lansing Tax Parcels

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
  "action": "government.usgis_city_of_lansin_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Wards (City of Lansing)

`government.usgis_city_of_lansin_top3.get` · `GET /services/Wards/FeatureServer/0/query` · passed 3/3 live tests, ~95 ms

City of Lansing Wards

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
  "action": "government.usgis_city_of_lansin_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Lansing

`government.usgis_city_of_lansin_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~59 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Flood_Zones"` |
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
  "action": "government.usgis_city_of_lansin_rows.get",
  "inputs": {
    "service": "Flood_Zones",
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

