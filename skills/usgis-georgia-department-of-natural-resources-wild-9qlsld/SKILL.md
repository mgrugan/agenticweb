# Georgia Department of Natural Resources - Wildlife Resources Division

Public records and map data published by Georgia Department of Natural Resources - Wildlife Resources Division in the United States: WRD WMA Public, WRD Hunting Points, Trout Fishing.

- **Category:** government
- **Website:** https://services6.arcgis.com/9QlSLDqa0P1cHLhu/arcgis/rest/services
- **API:** https://services6.arcgis.com/9QlSLDqa0P1cHLhu/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Georgia Department of Natural Resourc…

`government.usgis_georgia_depart_services.list` · `GET /services` · passed 3/3 live tests, ~309 ms

List the map data services published by Georgia Department of Natural Resources - Wildlife Resources Division

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_georgia_depart_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### WRD WMA Public (Georgia Department of Natural Resources - Wildlife Resources …

`government.usgis_georgia_depart_top1.get` · `GET /services/WRD_WMA_Public/FeatureServer/0/query` · passed 3/3 live tests, ~90 ms

View of master geodatabase of WMA boundaries and related features for use in publicly available webmaps/apps.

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
  "action": "government.usgis_georgia_depart_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### WRD Hunting Points (Georgia Department of Natural Resources - Wildlife Resour…

`government.usgis_georgia_depart_top2.get` · `GET /services/WRD_Hunting_Points/FeatureServer/0/query` · passed 3/3 live tests, ~73 ms

Used in main interactive map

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
  "action": "government.usgis_georgia_depart_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Trout Fishing (Georgia Department of Natural Resources - Wildlife Resources D…

`government.usgis_georgia_depart_top3.get` · `GET /services/Trout_Fishing/FeatureServer/0/query` · passed 3/3 live tests, ~224 ms

This feature service contains layers associated with trout fishing in Georgia. Layers include ADA Access, Trout Stream, Non-Trout Stream, Special Regulations and Heavily Stocked.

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
  "action": "government.usgis_georgia_depart_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Georgia Department of Natural Resou…

`government.usgis_georgia_depart_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~183 ms

Get rows from any data layer published by Georgia Department of Natural Resources - Wildlife Resources Division

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"WRD_WMA_Public"` |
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
  "action": "government.usgis_georgia_depart_rows.get",
  "inputs": {
    "service": "WRD_WMA_Public",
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

