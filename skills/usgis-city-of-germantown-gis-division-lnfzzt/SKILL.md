# City of Germantown GIS Division

Public records and map data published by City of Germantown GIS Division in the United States: Phase Map - Hyper-Reach, Germantown Addresses, Snow Plow Routes.

- **Category:** government
- **Website:** https://services5.arcgis.com/LnfZzt7NtPrHmp5p/arcgis/rest/services
- **API:** https://services5.arcgis.com/LnfZzt7NtPrHmp5p/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Germantown GIS Division

`government.usgis_city_of_german_services.list` · `GET /services` · passed 3/3 live tests, ~416 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_german_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Phase Map - Hyper-Reach (City of Germantown GIS Division)

`government.usgis_city_of_german_top1.get` · `GET /services/Phase_Map/FeatureServer/0/query` · passed 3/3 live tests, ~146 ms

Phase Map - Hyper-Reach, published by City of Germantown GIS Division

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
  "action": "government.usgis_city_of_german_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Snow Plow Routes (City of Germantown GIS Division)

`government.usgis_city_of_german_top3.get` · `GET /services/Snow_Plow_Routes/FeatureServer/0/query` · passed 3/3 live tests, ~120 ms

This table describes the administration and ownership of the segment of road.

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
  "action": "government.usgis_city_of_german_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Germantown GIS Division

`government.usgis_city_of_german_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~31 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Phase_Map"` |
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
  "action": "government.usgis_city_of_german_rows.get",
  "inputs": {
    "service": "Phase_Map",
    "layer": 0,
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

- `/services/Germantown_Addresses_2024/FeatureServer/0/query`: failed live test: site returned an error

