# City of Lancaster IT

Public records and map data published by City of Lancaster IT in the United States: StoryMap Overview, Project Section Points, Developement Fees.

- **Category:** government
- **Website:** https://services7.arcgis.com/nSZffRgjBDuTMleo/arcgis/rest/services
- **API:** https://services7.arcgis.com/nSZffRgjBDuTMleo/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Lancaster IT

`government.usgis_city_of_lancas_services.list` · `GET /services` · passed 3/3 live tests, ~197 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_lancas_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### StoryMap Overview (City of Lancaster IT)

`government.usgis_city_of_lancas_top1.get` · `GET /services/StoryMap_Overview/FeatureServer/13/query` · passed 3/3 live tests, ~118 ms

Projects for Lancaster StoryMap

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
  "action": "government.usgis_city_of_lancas_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Project Section Points (City of Lancaster IT)

`government.usgis_city_of_lancas_top2.get` · `GET /services/Project_Section_Points/FeatureServer/4/query` · passed 3/3 live tests, ~111 ms

Projects supporting the Lancaster Projects StoryMap guided tours.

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
  "action": "government.usgis_city_of_lancas_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Developement Fees (City of Lancaster IT)

`government.usgis_city_of_lancas_top3.get` · `GET /services/Developement_Fees/FeatureServer/0/query` · passed 3/3 live tests, ~123 ms

Features outlining boundaries that are part of the Development Fee Incentive Program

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
  "action": "government.usgis_city_of_lancas_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Lancaster IT

`government.usgis_city_of_lancas_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~33 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"StoryMap_Overview"` |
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
  "action": "government.usgis_city_of_lancas_rows.get",
  "inputs": {
    "service": "StoryMap_Overview",
    "layer": 13,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services7.arcgis.com.

