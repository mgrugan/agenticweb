# New Mexico Bureau of Geology - modified from USGS HUC6 datasets

Public records and map data published by New Mexico Bureau of Geology - modified from USGS HUC6 datasets in the United States: New Mexico Water Security Planning Act Story Map Content WFL1, Partners in Energy Story Map 2021 WFL1, Xcel Energy Electric Service PiE States.

- **Category:** government
- **Website:** https://services3.arcgis.com/4YTbHiZJo1K5fLIy/arcgis/rest/services
- **API:** https://services3.arcgis.com/4YTbHiZJo1K5fLIy/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by New Mexico Bureau of Geology - modifi…

`government.usgis_new_mexico_bur_services.list` · `GET /services` · passed 3/3 live tests, ~322 ms

List the map data services published by New Mexico Bureau of Geology - modified from USGS HUC6 datasets

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_new_mexico_bur_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### New Mexico Water Security Planning Act Story Map Content WFL1 (New Mexico Bur…

`government.usgis_new_mexico_bur_top1.get` · `GET /services/New_Mexico_Water_Security_Planning_Act_Story_Map_Content_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~90 ms

New Mexico Water Security Planning Act Story Map Content WFL1, published by New Mexico Bureau of Geology - modified from USGS HUC6 datasets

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
  "action": "government.usgis_new_mexico_bur_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Partners in Energy Story Map 2021 WFL1 (New Mexico Bureau of Geology - modifi…

`government.usgis_new_mexico_bur_top2.get` · `GET /services/Partners_in_Energy_Story_Map_2021_WFL1/FeatureServer/1/query` · passed 3/3 live tests, ~96 ms

Community highlights and savings data to use for PiE Story Map 2021.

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
  "action": "government.usgis_new_mexico_bur_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Xcel Energy Electric Service PiE States (New Mexico Bureau of Geology - modif…

`government.usgis_new_mexico_bur_top3.get` · `GET /services/Xcel_Energy_Electric_Service_PiE_States/FeatureServer/20/query` · passed 3/3 live tests, ~91 ms

Wisconsin , Minnesota, and Colorado Xcel Energy electric service territories. Estimates - do not use for service location.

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
  "action": "government.usgis_new_mexico_bur_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by New Mexico Bureau of Geology - modi…

`government.usgis_new_mexico_bur_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~30 ms

Get rows from any data layer published by New Mexico Bureau of Geology - modified from USGS HUC6 datasets

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"New_Mexico_Water_Security_Planning_Act_Story_Map_Content_WFL1"` |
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
  "action": "government.usgis_new_mexico_bur_rows.get",
  "inputs": {
    "service": "New_Mexico_Water_Security_Planning_Act_Story_Map_Content_WFL1",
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

