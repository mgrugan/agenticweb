# North County Food Policy Council

Public records and map data published by North County Food Policy Council in the United States: Public Transit Stops, Transit Routes, and Transit Access in San Diego County, USA Title I Schools 2018-2019, Agua Hedionda Lagoon Map.

- **Category:** government
- **Website:** https://services1.arcgis.com/rvD4Y1nm1VbVDxJv/arcgis/rest/services
- **API:** https://services1.arcgis.com/rvD4Y1nm1VbVDxJv/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by North County Food Policy Council

`government.usgis_north_county_f_services.list` · `GET /services` · passed 3/3 live tests, ~1810 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_north_county_f_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Public Transit Stops, Transit Routes, and Transit Access in San Diego County …

`government.usgis_north_county_f_top1.get` · `GET /services/Transitlayerfixed/FeatureServer/0/query` · passed 3/3 live tests, ~207 ms

Bus stops, transit routes, and 1/4 mile buffers around bus stops.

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
  "action": "government.usgis_north_county_f_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### USA Title I Schools 2018-2019 (North County Food Policy Council)

`government.usgis_north_county_f_top2.get` · `GET /services/USA_Title_I_Schools_2018_2019_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~166 ms

Title I eligible schools in the United States, Guam, and Puerto Rico. Utilizing NCES (National Center for Education Statistics) data for 2018-2019.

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
  "action": "government.usgis_north_county_f_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Agua Hedionda Lagoon Map (North County Food Policy Council)

`government.usgis_north_county_f_top3.get` · `GET /services/Agua_Hedionda_Lagoon_Map/FeatureServer/0/query` · passed 3/3 live tests, ~194 ms

A map of faciliites around the Agua Hedionda Lagoon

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
  "action": "government.usgis_north_county_f_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by North County Food Policy Council

`government.usgis_north_county_f_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~95 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Transitlayerfixed"` |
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
  "action": "government.usgis_north_county_f_rows.get",
  "inputs": {
    "service": "Transitlayerfixed",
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

