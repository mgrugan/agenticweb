# Allegany County Planning Department

Public records and map data published by Allegany County Planning Department in the United States: AlleganyCounty TownsVillages, AlleganyCounty SummerTourism.

- **Category:** government
- **Website:** https://services1.arcgis.com/7yoXB96AphcW0zlQ/arcgis/rest/services
- **API:** https://services1.arcgis.com/7yoXB96AphcW0zlQ/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Allegany County Planning Department

`government.usgis_allegany_count_services.list` · `GET /services` · passed 3/3 live tests, ~210 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_allegany_count_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### AlleganyCounty TownsVillages (Allegany County Planning Department)

`government.usgis_allegany_count_top1.get` · `GET /services/AlleganyCounty_TownsVillages/FeatureServer/0/query` · passed 3/3 live tests, ~131 ms

Allegany County Towns and Villages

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
  "action": "government.usgis_allegany_count_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### AlleganyCounty SummerTourism (Allegany County Planning Department)

`government.usgis_allegany_count_top2.get` · `GET /services/AlleganyCounty_SummerTourism/FeatureServer/0/query` · passed 3/3 live tests, ~171 ms

Allegany County Summer Tourism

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
  "action": "government.usgis_allegany_count_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Allegany County Planning Department

`government.usgis_allegany_count_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~79 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"AlleganyCounty_TownsVillages"` |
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
  "action": "government.usgis_allegany_count_rows.get",
  "inputs": {
    "service": "AlleganyCounty_TownsVillages",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

