# City of Fredericton

Public records and map data published by City of Fredericton in the United States: BusStops, Recycling Depots / Points de recyclage, Bus Stops.

- **Category:** government
- **Website:** https://services2.arcgis.com/iLWAxhpxafhOza2U/arcgis/rest/services
- **API:** https://services2.arcgis.com/iLWAxhpxafhOza2U/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Fredericton

`government.usgis_city_of_freder_services.list` · `GET /services` · passed 3/3 live tests, ~2127 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_freder_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### BusStops (City of Fredericton)

`government.usgis_city_of_freder_top1.get` · `GET /services/BusStops/FeatureServer/0/query` · passed 3/3 live tests, ~198 ms

Bus Stops for Fredericton Transit. Stops were field checked and inventoried in 2017.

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
  "action": "government.usgis_city_of_freder_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Bus Stops (City of Fredericton)

`government.usgis_city_of_freder_top3.get` · `GET /services/BusStop_GTFS_August8/FeatureServer/1/query` · passed 3/3 live tests, ~160 ms

City of Fredericton transit stop locations. Data provided and maintained by Fredericton Transit.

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
  "action": "government.usgis_city_of_freder_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Fredericton

`government.usgis_city_of_freder_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~69 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"BusStops"` |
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
  "action": "government.usgis_city_of_freder_rows.get",
  "inputs": {
    "service": "BusStops",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

## Not used

- `/services/Recycling_Depots/FeatureServer/0/query`: failed live test: site returned an error

