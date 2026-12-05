# New York State GIS Clearinghouse

Public records and map data published by New York State GIS Clearinghouse in the United States: CNY Stormwater Features Map WFL (2020), 10 ft Contours, Slopes Greater than 15 Percent.

- **Category:** government
- **Website:** https://services7.arcgis.com/TJV6ppOz4CURhO5F/arcgis/rest/services
- **API:** https://services7.arcgis.com/TJV6ppOz4CURhO5F/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by New York State GIS Clearinghouse

`government.usgis_new_york_state_services.list` · `GET /services` · passed 3/3 live tests, ~168 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_new_york_state_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### CNY Stormwater Features Map WFL (2020) (New York State GIS Clearinghouse)

`government.usgis_new_york_state_top1.get` · `GET /services/CNY_Stormwater_Features_Map_2020_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~102 ms

This map is designed to assist operators of regulated Municipal Separate Storm Sewer Systems (MS4) in the Syracuse Urbanized Area (SUA) comply with the requirements of the NYS SPDES General Permit for Stormwater Discharges from MS4s.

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
  "action": "government.usgis_new_york_state_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### 10 ft Contours (New York State GIS Clearinghouse)

`government.usgis_new_york_state_top2.get` · `GET /services/10_ft_Contours/FeatureServer/19/query` · passed 3/3 live tests, ~109 ms

Elevation contours at 10-foot intervals relative to mean sea level.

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
  "action": "government.usgis_new_york_state_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Slopes Greater than 15 Percent (New York State GIS Clearinghouse)

`government.usgis_new_york_state_top3.get` · `GET /services/Slopes_Greater_than_15_Percent/FeatureServer/78/query` · passed 3/3 live tests, ~98 ms

Polygons showing areas with slopes greater than 15%.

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
  "action": "government.usgis_new_york_state_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by New York State GIS Clearinghouse

`government.usgis_new_york_state_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~32 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"CNY_Stormwater_Features_Map_2020_WFL1"` |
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
  "action": "government.usgis_new_york_state_rows.get",
  "inputs": {
    "service": "CNY_Stormwater_Features_Map_2020_WFL1",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services7.arcgis.com.

