# City of Lewisville

Public records and map data published by City of Lewisville in the United States: City Limits Polygon View, Apartments view, Parcels Hosted.

- **Category:** government
- **Website:** https://services2.arcgis.com/kXGqZY4GIOcEYxoF/arcgis/rest/services
- **API:** https://services2.arcgis.com/kXGqZY4GIOcEYxoF/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Lewisville

`government.usgis_city_of_lewisv_services.list` · `GET /services` · passed 3/3 live tests, ~1616 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_lewisv_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### City Limits Polygon View (City of Lewisville)

`government.usgis_city_of_lewisv_top1.get` · `GET /services/City_Limits_Polygon_View/FeatureServer/0/query` · passed 3/3 live tests, ~69 ms

View of city limits of Lewisville (polygon)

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
  "action": "government.usgis_city_of_lewisv_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Apartments view (City of Lewisville)

`government.usgis_city_of_lewisv_top2.get` · `GET /services/Apartments_view/FeatureServer/0/query` · passed 3/3 live tests, ~74 ms

This shows the apartments, apartment buildings, and delineations in Lewisville, Texas.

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
  "action": "government.usgis_city_of_lewisv_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Parcels Hosted (City of Lewisville)

`government.usgis_city_of_lewisv_top3.get` · `GET /services/Parcels_Hosted/FeatureServer/0/query` · passed 3/3 live tests, ~59 ms

Parcels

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
  "action": "government.usgis_city_of_lewisv_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Lewisville

`government.usgis_city_of_lewisv_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~60 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"City_Limits_Polygon_View"` |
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
  "action": "government.usgis_city_of_lewisv_rows.get",
  "inputs": {
    "service": "City_Limits_Polygon_View",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

