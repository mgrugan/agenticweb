# Milwaukee County GIS & Land Information

Public records and map data published by Milwaukee County GIS & Land Information in the United States: Milwaukee County Parks Retiring, Milwaukee County Parcels with Property Information, Milwaukee County Municipal Boundaries.

- **Category:** government
- **Website:** https://services2.arcgis.com/s1wgJQKbKJihhhaT/arcgis/rest/services
- **API:** https://services2.arcgis.com/s1wgJQKbKJihhhaT/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Milwaukee County GIS & Land Information

`government.usgis_milwaukee_coun_services.list` · `GET /services` · passed 3/3 live tests, ~767 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_milwaukee_coun_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Milwaukee County Parks Retiring (Milwaukee County GIS & Land Information)

`government.usgis_milwaukee_coun_top1.get` · `GET /services/Milwaukee_County_Parks/FeatureServer/7/query` · passed 3/3 live tests, ~145 ms

Layer to retire end of 2026 see details about replacement. This dataset represents sites owned and/or operated by Milwaukee County Parks. Sites include parks, parkways, golf courses, dog exercise areas and natural areas.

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
  "action": "government.usgis_milwaukee_coun_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Milwaukee County Parcels with Property Information (Milwaukee County GIS & La…

`government.usgis_milwaukee_coun_top2.get` · `GET /services/Milwaukee_County_Parcels_Property_Information_view/FeatureServer/58/query` · passed 3/3 live tests, ~104 ms

Polygons representing tax parcels covering Milwaukee County, WI.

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
  "action": "government.usgis_milwaukee_coun_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Milwaukee County Municipal Boundaries (Milwaukee County GIS & Land Information)

`government.usgis_milwaukee_coun_top3.get` · `GET /services/Milwaukee_County_Municipal_Boundaries/FeatureServer/51/query` · passed 3/3 live tests, ~100 ms

Municipal boundaries within Milwaukee County.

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
  "action": "government.usgis_milwaukee_coun_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Milwaukee County GIS & Land Informa…

`government.usgis_milwaukee_coun_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~35 ms

Get rows from any data layer published by Milwaukee County GIS & Land Information

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Milwaukee_County_Parks"` |
| `layer` | yes | integer | `7` |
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
  "action": "government.usgis_milwaukee_coun_rows.get",
  "inputs": {
    "service": "Milwaukee_County_Parks",
    "layer": 7,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

