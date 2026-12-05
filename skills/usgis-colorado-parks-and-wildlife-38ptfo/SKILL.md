# Colorado Parks and Wildlife

Public records and map data published by Colorado Parks and Wildlife in the United States: Roads, Highways in Lake County, Colorado, Lake County PLSS Sections.

- **Category:** government
- **Website:** https://services1.arcgis.com/38PTfoP8IjlBsxZN/arcgis/rest/services
- **API:** https://services1.arcgis.com/38PTfoP8IjlBsxZN/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Colorado Parks and Wildlife

`government.usgis_colorado_parks_services.list` · `GET /services` · passed 3/3 live tests, ~252 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_colorado_parks_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Roads (Colorado Parks and Wildlife)

`government.usgis_colorado_parks_top1.get` · `GET /services/Roads/FeatureServer/0/query` · passed 3/3 live tests, ~124 ms

Roads in Lake County, Colorado. Used for general reference, geoprocessing, cartography, HUTF and HPMS processes. May not be an exhaustive list of features.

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
  "action": "government.usgis_colorado_parks_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Highways in Lake County, Colorado (Colorado Parks and Wildlife)

`government.usgis_colorado_parks_top2.get` · `GET /services/Highways/FeatureServer/0/query` · passed 3/3 live tests, ~142 ms

Used for general reference, geoprocessing, and cartography.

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
  "action": "government.usgis_colorado_parks_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Colorado Parks and Wildlife

`government.usgis_colorado_parks_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~51 ms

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
  "action": "government.usgis_colorado_parks_rows.get",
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

Crawled 0 page(s) on https://services1.arcgis.com.

## Not used

- `/services/LCSections/FeatureServer/0/query`: failed live test: site returned an error

