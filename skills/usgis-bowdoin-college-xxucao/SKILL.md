# Bowdoin College

Public records and map data published by Bowdoin College in the United States: 30min Model WFL1, DelmarDivisions, Layers.

- **Category:** government
- **Website:** https://services5.arcgis.com/XxUCAomfrlQ5WmO5/arcgis/rest/services
- **API:** https://services5.arcgis.com/XxUCAomfrlQ5WmO5/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Bowdoin College

`government.usgis_bowdoin_colleg_services.list` · `GET /services` · passed 3/3 live tests, ~646 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_bowdoin_colleg_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### 30min Model WFL1 (Bowdoin College)

`government.usgis_bowdoin_colleg_top1.get` · `GET /services/30min_Model_WFL1/FeatureServer/1/query` · passed 3/3 live tests, ~111 ms

30min model with comparison built in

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
  "action": "government.usgis_bowdoin_colleg_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### DelmarDivisions (Bowdoin College)

`government.usgis_bowdoin_colleg_top2.get` · `GET /services/DelmarDivisions/FeatureServer/0/query` · passed 3/3 live tests, ~102 ms

This map analyzes socioecnomic divisions and cultural amenity hotspots along Delmar Boulevard in Saint Louis, Missouri.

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
  "action": "government.usgis_bowdoin_colleg_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Layers (Bowdoin College)

`government.usgis_bowdoin_colleg_top3.get` · `GET /services/Layers/FeatureServer/0/query` · passed 3/3 live tests, ~122 ms

This layer supplies additional features needed for a storymap concerning socioeconomic divide in St. Louis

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
  "action": "government.usgis_bowdoin_colleg_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Bowdoin College

`government.usgis_bowdoin_colleg_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~36 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"30min_Model_WFL1"` |
| `layer` | yes | integer | `1` |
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
  "action": "government.usgis_bowdoin_colleg_rows.get",
  "inputs": {
    "service": "30min_Model_WFL1",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

