# Caltrans District 11

Public records and map data published by Caltrans District 11 in the United States: San Diego Park and Ride Locations, Caltrans District 11 Culverts AGO.

- **Category:** government
- **Website:** https://services.arcgis.com/KyHocfrV03yGHWhy/arcgis/rest/services
- **API:** https://services.arcgis.com/KyHocfrV03yGHWhy/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Caltrans District 11

`government.usgis_caltrans_distr_services.list` · `GET /services` · passed 3/3 live tests, ~189 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_caltrans_distr_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### San Diego Park and Ride Locations (Caltrans District 11)

`government.usgis_caltrans_distr_top1.get` · `GET /services/D11_ParkandRide_AGO/FeatureServer/0/query` · passed 3/3 live tests, ~147 ms

Park and Ride Lot Information Park and Ride Online Map There are 51 active Park and Ride facilities in San Diego County. 31 of these facilities are owned by the State of California. 20 of these facilities are owned by other entities.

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
  "action": "government.usgis_caltrans_distr_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Caltrans District 11 Culverts AGO (Caltrans District 11)

`government.usgis_caltrans_distr_top2.get` · `GET /services/D11_Culverts/FeatureServer/1/query` · passed 3/3 live tests, ~151 ms

CIMS is a standardized statewide approach for maintaining and inspecting Caltrans’ culverts and related drainage system assets, as well as inspecting the physical characteristics and condition of those assets. CIMS has been a multi-year collaboration between the Culvert Inspection Program (CIP) and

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
  "action": "government.usgis_caltrans_distr_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Caltrans District 11

`government.usgis_caltrans_distr_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~79 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"D11_ParkandRide_AGO"` |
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
  "action": "government.usgis_caltrans_distr_rows.get",
  "inputs": {
    "service": "D11_ParkandRide_AGO",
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

