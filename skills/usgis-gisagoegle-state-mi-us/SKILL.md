# gisagoegle.state.mi.us

Public records and map data published by gisagoegle.state.mi.us in the United States: Michigan Air Quality Monitoring Data (All), Michigan Air Quality Monitoring Data (Latest), Michigan Concentrated Animal Feeding Operations (CAFOs) Pre-2023.

- **Category:** government
- **Website:** https://gisagoegle.state.mi.us/arcgis/rest/services
- **API:** https://gisagoegle.state.mi.us/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gisagoegle.state.mi.us

`government.usgis_gisagoegle_sta_services.list` · `GET /services` · passed 3/3 live tests, ~38 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gisagoegle_sta_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Michigan Air Quality Monitoring Data (All) (gisagoegle.state.mi.us)

`government.usgis_gisagoegle_sta_top1.get` · `GET /services/EGLE/AirQualityMonitoringData/FeatureServer/0/query` · passed 3/3 live tests, ~311 ms

Point layer of EGLE's air monitoring stations that includes all measurements taken, including the latest hour.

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
  "action": "government.usgis_gisagoegle_sta_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Michigan Concentrated Animal Feeding Operations (CAFOs) Pre-2023 (gisagoegle.…

`government.usgis_gisagoegle_sta_top3.get` · `GET /services/EGLE/ConcentratedAnimalFeedingOperations/FeatureServer/0/query` · passed 3/3 live tests, ~66 ms

Regulated Concentrated Animal Feeding Operations (CAFOs) in Michigan. These are large-scale industrial facilities for raising animals and are subject to regulation by EGLE based on the number of animals it stables or confines.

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
  "action": "government.usgis_gisagoegle_sta_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gisagoegle.state.mi.us.

## Not used

- `/services/EGLE/AirQualityMonitoringData/MapServer/1/query`: failed live test: site returned an error

