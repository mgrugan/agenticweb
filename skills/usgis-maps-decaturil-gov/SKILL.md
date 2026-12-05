# maps.decaturil.gov

Public records and map data published by maps.decaturil.gov in the United States: Weed Mowing Districts, Snow Plot Routes (Portal), Water Mains for Fire (6 inch).

- **Category:** government
- **Website:** https://maps.decaturil.gov/arcgis/rest/services
- **API:** https://maps.decaturil.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by maps.decaturil.gov

`government.usgis_maps_decaturil_services.list` · `GET /services` · passed 3/3 live tests, ~51 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_decaturil_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Weed Mowing Districts (maps.decaturil.gov)

`government.usgis_maps_decaturil_top1.get` · `GET /services/Weed_Mowing_Districts/FeatureServer/0/query` · passed 3/3 live tests, ~500 ms

Polygon boundaries that divide the City of Decatur into districts which contain lots to be mowed.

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
  "action": "government.usgis_maps_decaturil_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Snow Plot Routes (Portal) (maps.decaturil.gov)

`government.usgis_maps_decaturil_top2.get` · `GET /services/PublicWorks/snow_plow_routes/FeatureServer/0/query` · passed 3/3 live tests, ~1390 ms

Snow plow routes for use in Compasscom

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
  "action": "government.usgis_maps_decaturil_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Water Mains for Fire (6 inch) (maps.decaturil.gov)

`government.usgis_maps_decaturil_top3.get` · `GET /services/Fire/water_system_mains_6_inch_for_fire/FeatureServer/0/query` · passed 3/3 live tests, ~80 ms

Water mains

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
  "action": "government.usgis_maps_decaturil_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by maps.decaturil.gov

`government.usgis_maps_decaturil_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~364 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Weed_Mowing_Districts"` |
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
  "action": "government.usgis_maps_decaturil_rows.get",
  "inputs": {
    "service": "Weed_Mowing_Districts",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps.decaturil.gov.

