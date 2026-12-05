# Sacramento GIS

Public records and map data published by Sacramento GIS in the United States: Parks, City of Sacramento Sites, City of Sacramento Traffic Signals.

- **Category:** government
- **Website:** https://services5.arcgis.com/54falWtcpty3V47Z/arcgis/rest/services
- **API:** https://services5.arcgis.com/54falWtcpty3V47Z/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Sacramento GIS

`government.usgis_sacramento_gis_services.list` · `GET /services` · passed 3/3 live tests, ~567 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_sacramento_gis_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Parks (Sacramento GIS)

`government.usgis_sacramento_gis_top1.get` · `GET /services/Parks/FeatureServer/0/query` · passed 3/3 live tests, ~60 ms

To show existing parks within the City of Sacramento, CA.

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
  "action": "government.usgis_sacramento_gis_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### City of Sacramento Traffic Signals (Sacramento GIS)

`government.usgis_sacramento_gis_top3.get` · `GET /services/City_of_Sacramento_Traffic_Signals/FeatureServer/0/query` · passed 3/3 live tests, ~85 ms

City of Sacramento Traffic Signals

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
  "action": "government.usgis_sacramento_gis_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Sacramento GIS

`government.usgis_sacramento_gis_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~37 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Parks"` |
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
  "action": "government.usgis_sacramento_gis_rows.get",
  "inputs": {
    "service": "Parks",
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

- `/services/City_of_Sacramento_Sites/FeatureServer/0/query`: failed live test: site returned an error

