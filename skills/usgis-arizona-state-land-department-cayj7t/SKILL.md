# Arizona State Land Department

Public records and map data published by Arizona State Land Department in the United States: County Boundary 6199498317001271279, 2017-2023 VRU Crashes.

- **Category:** government
- **Website:** https://services5.arcgis.com/CaYJ7tAgshqNH4PD/arcgis/rest/services
- **API:** https://services5.arcgis.com/CaYJ7tAgshqNH4PD/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Arizona State Land Department

`government.usgis_arizona_state_services.list` · `GET /services` · passed 3/3 live tests, ~179 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_arizona_state_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### 2017-2023 VRU Crashes (Arizona State Land Department)

`government.usgis_arizona_state_top2.get` · `GET /services/2017_2023_VRU_Crashes/FeatureServer/0/query` · passed 3/3 live tests, ~100 ms

2017-2023 Arizona Crash Information System (ACIS) for the MetroPlan Flagstaff Region. This data focuses on Vulnerable Road Users: bikes, pedestrians, and people who roll outside a vehicle.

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
  "action": "government.usgis_arizona_state_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

## Not used

- `/services/County_Boundary_6199498317001271279/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

