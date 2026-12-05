# CITY OF CONWAY GIS

Public records and map data published by CITY OF CONWAY GIS in the United States: SHAPEFILES TO PUBLISH FOR ONLINE MAP, CONWAY RECREATION DATA, ROADS CLOSED.

- **Category:** government
- **Website:** https://services.arcgis.com/hnx6Tshv9A7VucmF/arcgis/rest/services
- **API:** https://services.arcgis.com/hnx6Tshv9A7VucmF/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by CITY OF CONWAY GIS

`government.usgis_city_of_conway_services.list` · `GET /services` · passed 3/3 live tests, ~221 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_conway_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### SHAPEFILES TO PUBLISH FOR ONLINE MAP (CITY OF CONWAY GIS)

`government.usgis_city_of_conway_top1.get` · `GET /services/SHAPEFILES_TO_PUBLISH_FOR_ONLINE_MAP/FeatureServer/0/query` · passed 3/3 live tests, ~177 ms

CONWAY LAYERS FOR ONLINE MAPS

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
  "action": "government.usgis_city_of_conway_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CONWAY RECREATION DATA (CITY OF CONWAY GIS)

`government.usgis_city_of_conway_top2.get` · `GET /services/CONWAY_RECREATION_DATA/FeatureServer/0/query` · passed 3/3 live tests, ~142 ms

CONWAY, SC REACRATION DATA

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
  "action": "government.usgis_city_of_conway_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by CITY OF CONWAY GIS

`government.usgis_city_of_conway_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~90 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"SHAPEFILES_TO_PUBLISH_FOR_ONLINE_MAP"` |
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
  "action": "government.usgis_city_of_conway_rows.get",
  "inputs": {
    "service": "SHAPEFILES_TO_PUBLISH_FOR_ONLINE_MAP",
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

## Not used

- `/services/ROADS_CLOSED/FeatureServer/0/query`: failed live test: site returned an error

