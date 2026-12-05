# Sedgwick County GIS

Public records and map data published by Sedgwick County GIS in the United States: WAMPO School Locations, WAMPO Cities Bikeways Dashboard 20260728.

- **Category:** government
- **Website:** https://services6.arcgis.com/Xj5oQOHmqKlB1HVs/arcgis/rest/services
- **API:** https://services6.arcgis.com/Xj5oQOHmqKlB1HVs/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Sedgwick County GIS

`government.usgis_sedgwick_count_services.list` · `GET /services` · passed 3/3 live tests, ~138 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_sedgwick_count_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### WAMPO School Locations (Sedgwick County GIS)

`government.usgis_sedgwick_count_top1.get` · `GET /services/WAMPO_School_Profiles_Point_Map/FeatureServer/0/query` · passed 3/3 live tests, ~94 ms

This feature includes the locations of WAMPO Schools as of the 2024-2025 school year along with basic infomation such as fall enrollment and school level (e.g., elementary, middle, high). All information comes from the Kansas State Department o Education (KSDE) online data portal.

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
  "action": "government.usgis_sedgwick_count_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### WAMPO Cities Bikeways Dashboard 20260728 (Sedgwick County GIS)

`government.usgis_sedgwick_count_top2.get` · `GET /services/WAMPO_Cities_Bikeways_Dashboard_20260728/FeatureServer/0/query` · passed 3/3 live tests, ~143 ms

WAMPO Cities Bikeways Dashboard 20260728, published by Sedgwick County GIS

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
  "action": "government.usgis_sedgwick_count_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Sedgwick County GIS

`government.usgis_sedgwick_count_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~53 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"WAMPO_School_Profiles_Point_Map"` |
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
  "action": "government.usgis_sedgwick_count_rows.get",
  "inputs": {
    "service": "WAMPO_School_Profiles_Point_Map",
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

