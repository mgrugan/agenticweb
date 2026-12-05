# Draper City GIS Division

Public records and map data published by Draper City GIS Division in the United States: DC Draper City Limits, Open Space, Parcels - Public.

- **Category:** government
- **Website:** https://services2.arcgis.com/nAPVXppTJAHM40Se/arcgis/rest/services
- **API:** https://services2.arcgis.com/nAPVXppTJAHM40Se/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Draper City GIS Division

`government.usgis_draper_city_gi_services.list` · `GET /services` · passed 3/3 live tests, ~808 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_draper_city_gi_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### DC Draper City Limits (Draper City GIS Division)

`government.usgis_draper_city_gi_top1.get` · `GET /services/DC_Draper_City_Limits/FeatureServer/39/query` · passed 3/3 live tests, ~147 ms

This layer is a polygon representing the current extent of Draper City.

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
  "action": "government.usgis_draper_city_gi_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Open Space (Draper City GIS Division)

`government.usgis_draper_city_gi_top2.get` · `GET /services/Open_Space/FeatureServer/9/query` · passed 3/3 live tests, ~344 ms

Parcels in Draper City designated with a land use of Open Space.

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
  "action": "government.usgis_draper_city_gi_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Draper City GIS Division

`government.usgis_draper_city_gi_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~38 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"DC_Draper_City_Limits"` |
| `layer` | yes | integer | `39` |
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
  "action": "government.usgis_draper_city_gi_rows.get",
  "inputs": {
    "service": "DC_Draper_City_Limits",
    "layer": 39,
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

- `/services/Public_Parcels/FeatureServer/11/query`: failed live test: site returned an error

