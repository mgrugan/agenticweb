# City of Edgewood

Public records and map data published by City of Edgewood in the United States: Roads, Plats, Waterbodies.

- **Category:** government
- **Website:** https://services.arcgis.com/Vf718JZV3goJ8GJT/arcgis/rest/services
- **API:** https://services.arcgis.com/Vf718JZV3goJ8GJT/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Edgewood

`government.usgis_city_of_edgewo_services.list` · `GET /services` · passed 3/3 live tests, ~196 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_edgewo_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Roads (City of Edgewood)

`government.usgis_city_of_edgewo_top1.get` · `GET /services/Roads/FeatureServer/0/query` · passed 3/3 live tests, ~234 ms

Consolidated layer of road arcs with classifications and more. Based on Pierce County Roads layer with additional local data.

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
  "action": "government.usgis_city_of_edgewo_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Plats (City of Edgewood)

`government.usgis_city_of_edgewo_top2.get` · `GET /services/Plats/FeatureServer/0/query` · passed 3/3 live tests, ~206 ms

Plats and short plats in Edgewood, Washington. Based on data initially produced by Pierce County GIS.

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
  "action": "government.usgis_city_of_edgewo_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Waterbodies (City of Edgewood)

`government.usgis_city_of_edgewo_top3.get` · `GET /services/Water_Bodies/FeatureServer/0/query` · passed 3/3 live tests, ~151 ms

Edgewood waterbodies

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
  "action": "government.usgis_city_of_edgewo_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Edgewood

`government.usgis_city_of_edgewo_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~119 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Roads"` |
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
  "action": "government.usgis_city_of_edgewo_rows.get",
  "inputs": {
    "service": "Roads",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

