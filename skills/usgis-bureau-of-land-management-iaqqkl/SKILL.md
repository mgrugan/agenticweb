# Bureau of Land Management

Public records and map data published by Bureau of Land Management in the United States: National Wildland Explorer, USFS lands available for sale 061625, Designated Wilderness.

- **Category:** government
- **Website:** https://services1.arcgis.com/IAQQkLXctKHrf8Av/arcgis/rest/services
- **API:** https://services1.arcgis.com/IAQQkLXctKHrf8Av/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Bureau of Land Management

`government.usgis_bureau_of_land_services.list` · `GET /services` · passed 3/3 live tests, ~583 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_bureau_of_land_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### National Wildland Explorer (Bureau of Land Management)

`government.usgis_bureau_of_land_top1.get` · `GET /services/National_Wildland_Explorer_updates_2025_WFL1/FeatureServer/13/query` · passed 3/3 live tests, ~151 ms

National Wildland Explorer, published by Bureau of Land Management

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
  "action": "government.usgis_bureau_of_land_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### USFS lands available for sale 061625 (Bureau of Land Management)

`government.usgis_bureau_of_land_top2.get` · `GET /services/USFS_lands_available_for_sale_061625/FeatureServer/1/query` · passed 3/3 live tests, ~111 ms

USFS lands available for sale 061625, published by Bureau of Land Management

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
  "action": "government.usgis_bureau_of_land_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Designated Wilderness (Bureau of Land Management)

`government.usgis_bureau_of_land_top3.get` · `GET /services/Designated_Wilderness/FeatureServer/0/query` · passed 3/3 live tests, ~104 ms

Federally Designated Wilderness in the United States.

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
  "action": "government.usgis_bureau_of_land_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Bureau of Land Management

`government.usgis_bureau_of_land_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~146 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"National_Wildland_Explorer_updates_2025_WFL1"` |
| `layer` | yes | integer | `13` |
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
  "action": "government.usgis_bureau_of_land_rows.get",
  "inputs": {
    "service": "National_Wildland_Explorer_updates_2025_WFL1",
    "layer": 13,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

