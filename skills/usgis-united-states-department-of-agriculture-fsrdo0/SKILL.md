# United States Department of Agriculture

Public records and map data published by United States Department of Agriculture in the United States: Lahaina Reentry Map Public WFL1, Hawaii NRHP Points, USDA Planting Zones, Maui County, Hawaii.

- **Category:** government
- **Website:** https://services3.arcgis.com/fsrDo0QMPlK9CkZD/arcgis/rest/services
- **API:** https://services3.arcgis.com/fsrDo0QMPlK9CkZD/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by United States Department of Agriculture

`government.usgis_united_states_services.list` · `GET /services` · passed 3/3 live tests, ~545 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_united_states_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Lahaina Reentry Map Public WFL1 (United States Department of Agriculture)

`government.usgis_united_states_top1.get` · `GET /services/Lahaina_Reentry_Map_Public_WFL1/FeatureServer/188/query` · passed 3/3 live tests, ~59 ms

9/3/2023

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
  "action": "government.usgis_united_states_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Hawaii NRHP Points (United States Department of Agriculture)

`government.usgis_united_states_top2.get` · `GET /services/Hawaii_NRHP_Points/FeatureServer/0/query` · passed 3/3 live tests, ~74 ms

This dataset is incomplete and inaccurate, use at own risk. Source: https://www.nps.gov/crgis/nr_data.htm NPS disclaimer: The National Register of Historic Places is the official Federal list of districts, sites, buildings, structures and objects significant in American history, architecture, archae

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
  "action": "government.usgis_united_states_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### USDA Planting Zones, Maui County, Hawaii (United States Department of Agricul…

`government.usgis_united_states_top3.get` · `GET /services/USDAPlantingZonesMauiCountyHawaii/FeatureServer/0/query` · passed 3/3 live tests, ~106 ms

United States Department of Agriculture - planting zones/hardiness for Maui County, Hawaii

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
  "action": "government.usgis_united_states_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by United States Department of Agricul…

`government.usgis_united_states_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~21 ms

Get rows from any data layer published by United States Department of Agriculture

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Lahaina_Reentry_Map_Public_WFL1"` |
| `layer` | yes | integer | `188` |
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
  "action": "government.usgis_united_states_rows.get",
  "inputs": {
    "service": "Lahaina_Reentry_Map_Public_WFL1",
    "layer": 188,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

