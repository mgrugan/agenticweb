# NOAA

Public records and map data published by NOAA in the United States: Availability of Bike Racks at Metro Stations WFL1, Urban Heat Index of Washington D C Sooin Choi WFL1, Counties of Nebraska.

- **Category:** government
- **Website:** https://services3.arcgis.com/vQ3OYhyPnynK3Zqb/arcgis/rest/services
- **API:** https://services3.arcgis.com/vQ3OYhyPnynK3Zqb/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by NOAA

`government.usgis_noaa_vq3oyh_services.list` · `GET /services` · passed 3/3 live tests, ~3525 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_noaa_vq3oyh_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Availability of Bike Racks at Metro Stations WFL1 (NOAA)

`government.usgis_noaa_vq3oyh_top1.get` · `GET /services/Availability_of_Bike_Racks_at_Metro_Stations_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~64 ms

This map shows the relative availability of bike racks at DC metro stations. Each red circle represents a metro station entrance and the relative number of bike racks within 100m of the entrance. This map could help a DDOT worker quickly see which stations may need more bike racks. Data limitation n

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
  "action": "government.usgis_noaa_vq3oyh_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Urban Heat Index of Washington D C Sooin Choi WFL1 (NOAA)

`government.usgis_noaa_vq3oyh_top2.get` · `GET /services/Urban_Heat_Index_of_Washington__D_C__Sooin_Choi_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~74 ms

This is a map of Washington, D.C.'s Urban Heat Index by ANC boundaries. Data also includes ANC boundaries, metro rail stations and lines, metro bus stations and lines, parks and recreational areas, and ward boundaries. All data is retrieved from Open Data DC.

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
  "action": "government.usgis_noaa_vq3oyh_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by NOAA

`government.usgis_noaa_vq3oyh_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~43 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Availability_of_Bike_Racks_at_Metro_Stations_WFL1"` |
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
  "action": "government.usgis_noaa_vq3oyh_rows.get",
  "inputs": {
    "service": "Availability_of_Bike_Racks_at_Metro_Stations_WFL1",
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

## Not used

- `/services/Counties_of_Nebraska/FeatureServer/0/query`: failed live test: site returned an error

