# City of Pendleton Public Works Dept.

Public records and map data published by City of Pendleton Public Works Dept. in the United States: wHydrant, UGBCity, Wetlands.

- **Category:** government
- **Website:** https://services3.arcgis.com/pi8Rll0S1Iwgkq8o/arcgis/rest/services
- **API:** https://services3.arcgis.com/pi8Rll0S1Iwgkq8o/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Pendleton Public Works Dept

`government.usgis_city_of_pendle_services.list` · `GET /services` · passed 3/3 live tests, ~276 ms

List the map data services published by City of Pendleton Public Works Dept.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_pendle_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### WHydrant (City of Pendleton Public Works Dept.)

`government.usgis_city_of_pendle_top1.get` · `GET /services/wHydrant/FeatureServer/2/query` · passed 3/3 live tests, ~197 ms

City of Pendleton Fire Hydrants.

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
  "action": "government.usgis_city_of_pendle_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### UGBCity (City of Pendleton Public Works Dept.)

`government.usgis_city_of_pendle_top2.get` · `GET /services/UGB_2015/FeatureServer/0/query` · passed 3/3 live tests, ~181 ms

Urban growth boundary layer of the Cities UGB Plan.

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
  "action": "government.usgis_city_of_pendle_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Wetlands (City of Pendleton Public Works Dept.)

`government.usgis_city_of_pendle_top3.get` · `GET /services/Wetlands/FeatureServer/0/query` · passed 3/3 live tests, ~117 ms

Wetlands polygons with cowardin classification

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
  "action": "government.usgis_city_of_pendle_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Pendleton Public Works Dept

`government.usgis_city_of_pendle_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~138 ms

Get rows from any data layer published by City of Pendleton Public Works Dept.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"wHydrant"` |
| `layer` | yes | integer | `2` |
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
  "action": "government.usgis_city_of_pendle_rows.get",
  "inputs": {
    "service": "wHydrant",
    "layer": 2,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

