# City of Manassas

Public records and map data published by City of Manassas in the United States: ManassasStormData, Airport Overlay Protection Areas, Airport Noise Contours.

- **Category:** government
- **Website:** https://services1.arcgis.com/3wpOgOChiWXPeFWB/arcgis/rest/services
- **API:** https://services1.arcgis.com/3wpOgOChiWXPeFWB/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Manassas

`government.usgis_city_of_manass_services.list` · `GET /services` · passed 3/3 live tests, ~214 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_manass_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### ManassasStormData (City of Manassas)

`government.usgis_city_of_manass_top1.get` · `GET /services/ManassasStormData/FeatureServer/0/query` · passed 3/3 live tests, ~83 ms

City of Manassas Stormwater Data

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
  "action": "government.usgis_city_of_manass_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Airport Noise Contours (City of Manassas)

`government.usgis_city_of_manass_top3.get` · `GET /services/Airport_Noise_Contours/FeatureServer/0/query` · passed 3/3 live tests, ~104 ms

City of Manassas Airport Noise Contours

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
  "action": "government.usgis_city_of_manass_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Manassas

`government.usgis_city_of_manass_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~51 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"ManassasStormData"` |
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
  "action": "government.usgis_city_of_manass_rows.get",
  "inputs": {
    "service": "ManassasStormData",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

## Not used

- `/services/Airport_Overlay_Protection_Areas/FeatureServer/0/query`: failed live test: site returned an error

