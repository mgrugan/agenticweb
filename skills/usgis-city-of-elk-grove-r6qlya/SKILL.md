# City of Elk Grove

Public records and map data published by City of Elk Grove in the United States: Adopted General Plan GIS Data, Private Development Projects, General Plan Adopted Figures Data.

- **Category:** government
- **Website:** https://services1.arcgis.com/r6QlyAADl0kfhp1m/arcgis/rest/services
- **API:** https://services1.arcgis.com/r6QlyAADl0kfhp1m/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Elk Grove

`government.usgis_city_of_elk_gr_services.list` · `GET /services` · passed 3/3 live tests, ~185 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_elk_gr_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Adopted General Plan GIS Data (City of Elk Grove)

`government.usgis_city_of_elk_gr_top1.get` · `GET /services/Adopted_General_Plan_GIS_Data/FeatureServer/19/query` · passed 3/3 live tests, ~114 ms

Data used to create select figures in the General Plan.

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
  "action": "government.usgis_city_of_elk_gr_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Private Development Projects (City of Elk Grove)

`government.usgis_city_of_elk_gr_top2.get` · `GET /services/Private_Development_Projects/FeatureServer/4/query` · passed 3/3 live tests, ~124 ms

Private development project boundaries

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
  "action": "government.usgis_city_of_elk_gr_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### General Plan Adopted Figures Data (City of Elk Grove)

`government.usgis_city_of_elk_gr_top3.get` · `GET /services/General_Plan_Adopted_Figures_Data/FeatureServer/69/query` · passed 3/3 live tests, ~101 ms

GIS data layers from the adopted General Plan dated February 27, 2019, including amendents adopted on December 11, 2019 and further updates through June 2021.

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
  "action": "government.usgis_city_of_elk_gr_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Elk Grove

`government.usgis_city_of_elk_gr_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~51 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Adopted_General_Plan_GIS_Data"` |
| `layer` | yes | integer | `19` |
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
  "action": "government.usgis_city_of_elk_gr_rows.get",
  "inputs": {
    "service": "Adopted_General_Plan_GIS_Data",
    "layer": 19,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

