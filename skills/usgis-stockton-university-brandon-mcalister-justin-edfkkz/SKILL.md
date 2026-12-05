# Stockton University Brandon McAlister Justin Duley

Public records and map data published by Stockton University Brandon McAlister Justin Duley in the United States: Renter WFL1, Housing WFL1, NJ FoodWaste Map3 WFL1.

- **Category:** government
- **Website:** https://services6.arcgis.com/EDFKKZivVyfUwPAb/arcgis/rest/services
- **API:** https://services6.arcgis.com/EDFKKZivVyfUwPAb/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Stockton University Brandon McAlister…

`government.usgis_stockton_unive_services.list` · `GET /services` · passed 3/3 live tests, ~834 ms

List the map data services published by Stockton University Brandon McAlister Justin Duley

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_stockton_unive_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Renter WFL1 (Stockton University Brandon McAlister Justin Duley)

`government.usgis_stockton_unive_top1.get` · `GET /services/Renter_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~94 ms

A map rpresentiong the number of renters compared to the number of burglaries per municipality for Atlantic County during the years 2018, 2019, and 2020.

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
  "action": "government.usgis_stockton_unive_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Housing WFL1 (Stockton University Brandon McAlister Justin Duley)

`government.usgis_stockton_unive_top2.get` · `GET /services/Housing_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~91 ms

Map showing the change single unit homes compared to the change in number of burglaries per municipality for the years 2018, 2019, and 2020.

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
  "action": "government.usgis_stockton_unive_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NJ FoodWaste Map3 WFL1 (Stockton University Brandon McAlister Justin Duley)

`government.usgis_stockton_unive_top3.get` · `GET /services/NJ_FoodWaste_Map3_WFL1/FeatureServer/1/query` · passed 3/3 live tests, ~83 ms

NJ FoodWaste Map3 WFL1, published by Stockton University Brandon McAlister Justin Duley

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
  "action": "government.usgis_stockton_unive_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Stockton University Brandon McAlist…

`government.usgis_stockton_unive_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~37 ms

Get rows from any data layer published by Stockton University Brandon McAlister Justin Duley

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Renter_WFL1"` |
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
  "action": "government.usgis_stockton_unive_rows.get",
  "inputs": {
    "service": "Renter_WFL1",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

