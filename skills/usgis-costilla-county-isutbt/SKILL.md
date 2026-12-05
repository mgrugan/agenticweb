# Costilla County

Public records and map data published by Costilla County in the United States: HUC12WatershedBoundaries, Sheridan Existing Landslide.

- **Category:** government
- **Website:** https://services6.arcgis.com/IsuTbTFjNGhfZB8v/arcgis/rest/services
- **API:** https://services6.arcgis.com/IsuTbTFjNGhfZB8v/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Costilla County

`government.usgis_costilla_count_services.list` · `GET /services` · passed 3/3 live tests, ~780 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_costilla_count_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### HUC12WatershedBoundaries (Costilla County)

`government.usgis_costilla_count_top1.get` · `GET /services/HUC12WatershedBoundaries/FeatureServer/34/query` · passed 3/3 live tests, ~102 ms

HUC12 Boundaries included in Elk Fire Assessment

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
  "action": "government.usgis_costilla_count_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Sheridan Existing Landslide (Costilla County)

`government.usgis_costilla_count_top2.get` · `GET /services/Sheridan_Existing_Landslide/FeatureServer/0/query` · passed 3/3 live tests, ~155 ms

Wyoming State Geological Survey and Wyoming Water Resource Data System Landslide database for Sheridan county downloaded March 3, 3205. https://www.wrds.uwyo.edu/wrds/wsgs/hazards/landslides/lshome.html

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
  "action": "government.usgis_costilla_count_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Costilla County

`government.usgis_costilla_count_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~39 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"HUC12WatershedBoundaries"` |
| `layer` | yes | integer | `34` |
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
  "action": "government.usgis_costilla_count_rows.get",
  "inputs": {
    "service": "HUC12WatershedBoundaries",
    "layer": 34,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

