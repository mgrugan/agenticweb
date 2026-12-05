# City of Manhattan

Public records and map data published by City of Manhattan in the United States: parksSnowIce2, MHK Street Centerlines View, Cemetery Web WGS 1984.

- **Category:** government
- **Website:** https://services.arcgis.com/rFQQFFw3jz8ox3VY/arcgis/rest/services
- **API:** https://services.arcgis.com/rFQQFFw3jz8ox3VY/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Manhattan

`government.usgis_city_of_manhat_services.list` · `GET /services` · passed 3/3 live tests, ~349 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_manhat_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### ParksSnowIce2 (City of Manhattan)

`government.usgis_city_of_manhat_top1.get` · `GET /services/parksSnowIce2/FeatureServer/0/query` · passed 3/3 live tests, ~214 ms

Manhattan Parks snow and ice removal priorities for winter 2014-2015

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
  "action": "government.usgis_city_of_manhat_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### MHK Street Centerlines View (City of Manhattan)

`government.usgis_city_of_manhat_top2.get` · `GET /services/MHK_Street_Centerlines_View/FeatureServer/15/query` · passed 3/3 live tests, ~196 ms

Manhattan, Kansas streets represented as linear features. No filter set.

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
  "action": "government.usgis_city_of_manhat_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Cemetery Web WGS 1984 (City of Manhattan)

`government.usgis_city_of_manhat_top3.get` · `GET /services/Cemetery_Web_6_29_2018_WGS_1984/FeatureServer/1/query` · passed 3/3 live tests, ~247 ms

Cemetery Web Map - Data has been projected to WGS 1984 for internet viewing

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
  "action": "government.usgis_city_of_manhat_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Manhattan

`government.usgis_city_of_manhat_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~127 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"parksSnowIce2"` |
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
  "action": "government.usgis_city_of_manhat_rows.get",
  "inputs": {
    "service": "parksSnowIce2",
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

