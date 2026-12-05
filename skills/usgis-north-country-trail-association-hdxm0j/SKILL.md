# North Country Trail Association

Public records and map data published by North Country Trail Association in the United States: DGMV, Grocery stores other food suppliers and food system in North Dakota 2026 WFL1, Map4fordashboard4 WFL1.

- **Category:** government
- **Website:** https://services3.arcgis.com/hDXM0jVzBTOKdR4i/arcgis/rest/services
- **API:** https://services3.arcgis.com/hDXM0jVzBTOKdR4i/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by North Country Trail Association

`government.usgis_north_country_services.list` · `GET /services` · passed 3/3 live tests, ~410 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_north_country_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### DGMV (North Country Trail Association)

`government.usgis_north_country_top1.get` · `GET /services/DGMV/FeatureServer/0/query` · passed 3/3 live tests, ~84 ms

Grain Movement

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
  "action": "government.usgis_north_country_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Grocery stores other food suppliers and food system in North Dakota 2026 WFL1…

`government.usgis_north_country_top2.get` · `GET /services/Grocery_stores__other_food_suppliers_and_food_system_in_North_Dakota_2026_WFL1/FeatureServer/1/query` · passed 3/3 live tests, ~92 ms

2026 dataset and spatial analysis of grocery stores, other food suppliers, distributors and socio economic indicators in North Dakota. This dataset was assembled by the NSF AgTech Engine in North Dakota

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
  "action": "government.usgis_north_country_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Map4fordashboard4 WFL1 (North Country Trail Association)

`government.usgis_north_country_top3.get` · `GET /services/Map4fordashboard4_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~88 ms

ForDashboardv4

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
  "action": "government.usgis_north_country_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by North Country Trail Association

`government.usgis_north_country_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~20 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"DGMV"` |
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
  "action": "government.usgis_north_country_rows.get",
  "inputs": {
    "service": "DGMV",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

