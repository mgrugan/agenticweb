# Alaska Food Policy Council

Public records and map data published by Alaska Food Policy Council in the United States: Shipping Timeline, Alaska Food Farms, Principal Ports in AK & WA.

- **Category:** government
- **Website:** https://services5.arcgis.com/safXUtzLIQBW8zqM/arcgis/rest/services
- **API:** https://services5.arcgis.com/safXUtzLIQBW8zqM/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Alaska Food Policy Council

`government.usgis_alaska_food_po_services.list` · `GET /services` · passed 3/3 live tests, ~196 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_alaska_food_po_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Shipping Timeline (Alaska Food Policy Council)

`government.usgis_alaska_food_po_top1.get` · `GET /services/Shipping_Timeline/FeatureServer/0/query` · passed 3/3 live tests, ~103 ms

Feature layer of the different shipping methods leafy greens use to arrive in the remote communities in Alaska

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
  "action": "government.usgis_alaska_food_po_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Alaska Food Farms (Alaska Food Policy Council)

`government.usgis_alaska_food_po_top2.get` · `GET /services/Food_Farms_in_AK_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~91 ms

Food-producing farms in Alaska, geocoded from Alaska DCCED business license records and categorized by farm type, including greenhouses, hydroponics, organic farms, and vegetable farms.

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
  "action": "government.usgis_alaska_food_po_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Alaska Food Policy Council

`government.usgis_alaska_food_po_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~1210 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Shipping_Timeline"` |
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
  "action": "government.usgis_alaska_food_po_rows.get",
  "inputs": {
    "service": "Shipping_Timeline",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

## Not used

- `/services/Principal_Ports_AK_WA/FeatureServer/0/query`: failed live test: site returned an error

