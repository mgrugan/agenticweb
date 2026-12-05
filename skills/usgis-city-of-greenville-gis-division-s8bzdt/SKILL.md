# City of Greenville GIS Division

Public records and map data published by City of Greenville GIS Division in the United States: SRTLayers, StreetBikeFacilities, Solid Waste Collection Labels.

- **Category:** government
- **Website:** https://services.arcgis.com/s8BzdTejnTIG3ix6/arcgis/rest/services
- **API:** https://services.arcgis.com/s8BzdTejnTIG3ix6/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Greenville GIS Division

`government.usgis_city_of_greenv_services.list` · `GET /services` · passed 3/3 live tests, ~304 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_greenv_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### StreetBikeFacilities (City of Greenville GIS Division)

`government.usgis_city_of_greenv_top2.get` · `GET /services/StreetBikeFacilities/FeatureServer/4/query` · passed 3/3 live tests, ~422 ms

Street Bike Facilities in Greenville, SC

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
  "action": "government.usgis_city_of_greenv_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Solid Waste Collection Labels (City of Greenville GIS Division)

`government.usgis_city_of_greenv_top3.get` · `GET /services/SolidWasteCollectionLabels/FeatureServer/0/query` · passed 3/3 live tests, ~149 ms

Layer used to show labels for Solid Waste and Recycling Collection data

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
  "action": "government.usgis_city_of_greenv_top3.get",
  "inputs": {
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

- `/services/SRTLayers/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

