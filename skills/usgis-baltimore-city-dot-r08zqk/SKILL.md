# Baltimore City DOT

Public records and map data published by Baltimore City DOT in the United States: ServiceDestinations, Virginia Railway Express Routes, Virginia Railway Express Stations.

- **Category:** government
- **Website:** https://services5.arcgis.com/R08zQK8FIswJUoyv/arcgis/rest/services
- **API:** https://services5.arcgis.com/R08zQK8FIswJUoyv/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Baltimore City DOT

`government.usgis_baltimore_city_services.list` · `GET /services` · passed 3/3 live tests, ~335 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_baltimore_city_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### ServiceDestinations (Baltimore City DOT)

`government.usgis_baltimore_city_top1.get` · `GET /services/ServiceDestinations/FeatureServer/19/query` · passed 3/3 live tests, ~115 ms

Destinations currently served by Baltimore's Charm City Circulator and possible future destinations.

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
  "action": "government.usgis_baltimore_city_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Baltimore City DOT

`government.usgis_baltimore_city_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~35 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"ServiceDestinations"` |
| `layer` | yes | integer | `19` |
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
  "action": "government.usgis_baltimore_city_rows.get",
  "inputs": {
    "service": "ServiceDestinations",
    "layer": 19,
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

- `/services/Virginia_Railway_Express_Routes/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Virginia_Railway_Express_Stations/FeatureServer/0/query`: failed live test: site returned an error

