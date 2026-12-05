# U.S. Census Data

Public records and map data published by U.S. Census Data in the United States: Broome Food Bank Layers, Binghamton University Parking Lots, Crime18.

- **Category:** government
- **Website:** https://services.arcgis.com/EEOLw7FvbUFCdg7T/arcgis/rest/services
- **API:** https://services.arcgis.com/EEOLw7FvbUFCdg7T/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by U.S. Census Data

`government.usgis_u_s_census_dat_services.list` · `GET /services` · passed 3/3 live tests, ~5775 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_u_s_census_dat_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Broome Food Bank Layers (U.S. Census Data)

`government.usgis_u_s_census_dat_top1.get` · `GET /services/Senior_Center/FeatureServer/1/query` · passed 3/3 live tests, ~231 ms

Broome Food Bank Layers, published by U.S. Census Data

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
  "action": "government.usgis_u_s_census_dat_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Crime18 (U.S. Census Data)

`government.usgis_u_s_census_dat_top3.get` · `GET /services/Crime18/FeatureServer/0/query` · passed 3/3 live tests, ~136 ms

JC Crime 2018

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
  "action": "government.usgis_u_s_census_dat_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by U.S. Census Data

`government.usgis_u_s_census_dat_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~124 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Senior_Center"` |
| `layer` | yes | integer | `1` |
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
  "action": "government.usgis_u_s_census_dat_rows.get",
  "inputs": {
    "service": "Senior_Center",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

## Not used

- `/services/Parking_Lots/FeatureServer/0/query`: failed live test: site returned an error

