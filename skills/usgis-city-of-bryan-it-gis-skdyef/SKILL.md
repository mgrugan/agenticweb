# City of Bryan IT GIS

Public records and map data published by City of Bryan IT GIS in the United States: Street Centerlines, Water Meters, downtown parking update 20240719.

- **Category:** government
- **Website:** https://services6.arcgis.com/skDYeFloTW88hhip/arcgis/rest/services
- **API:** https://services6.arcgis.com/skDYeFloTW88hhip/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Bryan IT GIS

`government.usgis_city_of_bryan_services.list` · `GET /services` · passed 3/3 live tests, ~189 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_bryan_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Street Centerlines (City of Bryan IT GIS)

`government.usgis_city_of_bryan_top1.get` · `GET /services/Street_Centerlines/FeatureServer/0/query` · passed 3/3 live tests, ~89 ms

COBGIS_DB1.BRAZOS_CENTERLINES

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
  "action": "government.usgis_city_of_bryan_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Water Meters (City of Bryan IT GIS)

`government.usgis_city_of_bryan_top2.get` · `GET /services/Water_Meters_Both/FeatureServer/8/query` · passed 3/3 live tests, ~70 ms

water meters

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
  "action": "government.usgis_city_of_bryan_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Downtown parking update 20240719 (City of Bryan IT GIS)

`government.usgis_city_of_bryan_top3.get` · `GET /services/downtown_parking_update_20240719/FeatureServer/8/query` · passed 3/3 live tests, ~111 ms

Possible parking locations for Downtown Bryan, Texas.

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
  "action": "government.usgis_city_of_bryan_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Bryan IT GIS

`government.usgis_city_of_bryan_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~34 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Street_Centerlines"` |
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
  "action": "government.usgis_city_of_bryan_rows.get",
  "inputs": {
    "service": "Street_Centerlines",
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

