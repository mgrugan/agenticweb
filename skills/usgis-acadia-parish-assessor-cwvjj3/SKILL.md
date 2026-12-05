# Acadia Parish Assessor

Public records and map data published by Acadia Parish Assessor in the United States: MobileMXD, Lots View, Block View.

- **Category:** government
- **Website:** https://services3.arcgis.com/cWVjJ3EL88oVeYPk/arcgis/rest/services
- **API:** https://services3.arcgis.com/cWVjJ3EL88oVeYPk/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Acadia Parish Assessor

`government.usgis_acadia_parish_services.list` · `GET /services` · passed 3/3 live tests, ~99 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_acadia_parish_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### MobileMXD (Acadia Parish Assessor)

`government.usgis_acadia_parish_top1.get` · `GET /services/MobileMXD/FeatureServer/0/query` · passed 3/3 live tests, ~65 ms

Mobile Parish Parcel Viewer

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
  "action": "government.usgis_acadia_parish_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Lots View (Acadia Parish Assessor)

`government.usgis_acadia_parish_top2.get` · `GET /services/Lots_View/FeatureServer/0/query` · passed 3/3 live tests, ~106 ms

View of a polygon hosted feature layer displaying the lot boundaries in Acadia Parish, Louisiana.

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
  "action": "government.usgis_acadia_parish_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Block View (Acadia Parish Assessor)

`government.usgis_acadia_parish_top3.get` · `GET /services/Block_view/FeatureServer/0/query` · passed 3/3 live tests, ~85 ms

View of a polygon hosted feature layer displaying the block boundaries in Acadia Parish, Louisiana.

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
  "action": "government.usgis_acadia_parish_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Acadia Parish Assessor

`government.usgis_acadia_parish_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~35 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"MobileMXD"` |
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
  "action": "government.usgis_acadia_parish_rows.get",
  "inputs": {
    "service": "MobileMXD",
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

