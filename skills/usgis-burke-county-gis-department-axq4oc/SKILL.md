# Burke County GIS Department

Public records and map data published by Burke County GIS Department in the United States: Convenience Sites, Schools Providing Child Care, Schools Not Providing Child Care.

- **Category:** government
- **Website:** https://services3.arcgis.com/axQ4OCSpcxALIQsV/arcgis/rest/services
- **API:** https://services3.arcgis.com/axQ4OCSpcxALIQsV/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Burke County GIS Department

`government.usgis_burke_county_g_services.list` · `GET /services` · passed 3/3 live tests, ~151 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_burke_county_g_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Convenience Sites (Burke County GIS Department)

`government.usgis_burke_county_g_top1.get` · `GET /services/Convenience_Sites/FeatureServer/0/query` · passed 3/3 live tests, ~126 ms

Waste management sites operated by Burke County NC General Services Department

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
  "action": "government.usgis_burke_county_g_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Schools Providing Child Care (Burke County GIS Department)

`government.usgis_burke_county_g_top2.get` · `GET /services/Schools_Providing_Child_Care/FeatureServer/0/query` · passed 3/3 live tests, ~90 ms

Temporary, emergency, out-of-school child care locations offered by Burke County Public Schools during the COVID-19 crisis.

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
  "action": "government.usgis_burke_county_g_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Schools Not Providing Child Care (Burke County GIS Department)

`government.usgis_burke_county_g_top3.get` · `GET /services/Schools_Not_Providing_Child_Care/FeatureServer/0/query` · passed 3/3 live tests, ~76 ms

Temporary, emergency, out-of-school child care locations offered by Burke County Public Schools during the COVID-19 crisis.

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
  "action": "government.usgis_burke_county_g_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Burke County GIS Department

`government.usgis_burke_county_g_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~73 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Convenience_Sites"` |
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
  "action": "government.usgis_burke_county_g_rows.get",
  "inputs": {
    "service": "Convenience_Sites",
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

