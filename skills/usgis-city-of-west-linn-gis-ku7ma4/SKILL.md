# City of West Linn GIS

Public records and map data published by City of West Linn GIS in the United States: West Linn Water System 2017 OSP 01, West Linn Sewer System 2017 OSP 01.

- **Category:** government
- **Website:** https://services.arcgis.com/Ku7Ma4Cmib83lqGs/arcgis/rest/services
- **API:** https://services.arcgis.com/Ku7Ma4Cmib83lqGs/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of West Linn GIS

`government.usgis_city_of_west_l_services.list` · `GET /services` · passed 3/3 live tests, ~283 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_west_l_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### West Linn Water System 2017 OSP 01 (City of West Linn GIS)

`government.usgis_city_of_west_l_top1.get` · `GET /services/West_Linn_Water_System_2017_OSP_01/FeatureServer/0/query` · passed 3/3 live tests, ~136 ms

This is the City of West Linn's Water Distribution System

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
  "action": "government.usgis_city_of_west_l_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### West Linn Sewer System 2017 OSP 01 (City of West Linn GIS)

`government.usgis_city_of_west_l_top2.get` · `GET /services/West_Linn_Sewer_System_2017_OSP_01/FeatureServer/0/query` · passed 3/3 live tests, ~172 ms

This is the City of West Linn's Sanitary Sewer System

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
  "action": "government.usgis_city_of_west_l_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of West Linn GIS

`government.usgis_city_of_west_l_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~93 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"West_Linn_Water_System_2017_OSP_01"` |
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
  "action": "government.usgis_city_of_west_l_rows.get",
  "inputs": {
    "service": "West_Linn_Water_System_2017_OSP_01",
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

