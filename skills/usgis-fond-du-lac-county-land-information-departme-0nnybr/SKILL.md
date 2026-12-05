# Fond du Lac County Land Information Department

Public records and map data published by Fond du Lac County Land Information Department in the United States: Municipal Boundary, Village Road Labels.

- **Category:** government
- **Website:** https://services5.arcgis.com/0NnyBRIEXFjUq7iY/arcgis/rest/services
- **API:** https://services5.arcgis.com/0NnyBRIEXFjUq7iY/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Fond du Lac County Land Information D…

`government.usgis_fond_du_lac_co_services.list` · `GET /services` · passed 3/3 live tests, ~824 ms

List the map data services published by Fond du Lac County Land Information Department

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_fond_du_lac_co_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Municipal Boundary (Fond du Lac County Land Information Department)

`government.usgis_fond_du_lac_co_top1.get` · `GET /services/Municipal_Boundary/FeatureServer/22/query` · passed 3/3 live tests, ~99 ms

This data was created to cartographically inform citizens as well as public and private officials of the location of municipal boundaries in Fond du Lac County.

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
  "action": "government.usgis_fond_du_lac_co_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Village Road Labels (Fond du Lac County Land Information Department)

`government.usgis_fond_du_lac_co_top2.get` · `GET /services/VillageRoadLabels/FeatureServer/0/query` · passed 3/3 live tests, ~111 ms

Village road lines merged to create labels for ArcGIS Online.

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
  "action": "government.usgis_fond_du_lac_co_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Fond du Lac County Land Information…

`government.usgis_fond_du_lac_co_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~32 ms

Get rows from any data layer published by Fond du Lac County Land Information Department

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Municipal_Boundary"` |
| `layer` | yes | integer | `22` |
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
  "action": "government.usgis_fond_du_lac_co_rows.get",
  "inputs": {
    "service": "Municipal_Boundary",
    "layer": 22,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

