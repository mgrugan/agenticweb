# Santa Barbara County Clerk-Recorder-Assessor Mapping Department

Public records and map data published by Santa Barbara County Clerk-Recorder-Assessor Mapping Department in the United States: SBCO County Boundary wOcean wIslands, Parcel layers ArcGISonline LUZO, flight apr clr zo lu ovy.

- **Category:** government
- **Website:** https://services.arcgis.com/KkJhFbLnXVqahKz2/arcgis/rest/services
- **API:** https://services.arcgis.com/KkJhFbLnXVqahKz2/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Santa Barbara County Clerk-Recorder-A…

`government.usgis_santa_barbara_services.list` · `GET /services` · passed 3/3 live tests, ~1338 ms

List the map data services published by Santa Barbara County Clerk-Recorder-Assessor Mapping Department

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_santa_barbara_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### SBCO County Boundary wOcean wIslands (Santa Barbara County Clerk-Recorder-Ass…

`government.usgis_santa_barbara_top1.get` · `GET /services/SBCO_County_Boundary_wOcean_wIslands/FeatureServer/0/query` · passed 3/3 live tests, ~119 ms

to provide a County Boundary for reference in GIS format consitent with the Assessors Assessors Parcelized Landbase.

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
  "action": "government.usgis_santa_barbara_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Parcel layers ArcGISonline LUZO (Santa Barbara County Clerk-Recorder-Assessor…

`government.usgis_santa_barbara_top2.get` · `GET /services/Parcel_layers_ArcGISonline_LUZO/FeatureServer/0/query` · passed 3/3 live tests, ~132 ms

Countywide GIS tax parcel layer was created for tax assessment purposes only. these parcels are not intended to indicate either parcel legality or a valid building site. This data has not been prepared for legal, engineering or surveying purposes. This dataset was originally started in July 1997 an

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
  "action": "government.usgis_santa_barbara_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Santa Barbara County Clerk-Recorder…

`government.usgis_santa_barbara_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~116 ms

Get rows from any data layer published by Santa Barbara County Clerk-Recorder-Assessor Mapping Department

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"SBCO_County_Boundary_wOcean_wIslands"` |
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
  "action": "government.usgis_santa_barbara_rows.get",
  "inputs": {
    "service": "SBCO_County_Boundary_wOcean_wIslands",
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

- `/services/flight_apr_clr_zo_lu_ovyy/FeatureServer/0/query`: failed live test: site returned an error

