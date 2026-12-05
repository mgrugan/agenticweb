# City of West Palm Beach GIS

Public records and map data published by City of West Palm Beach GIS in the United States: WPB Municipal Boundary, Future Land Use, Street Lights.

- **Category:** government
- **Website:** https://wpbgisportal.wpb.org/server/rest/services
- **API:** https://wpbgisportal.wpb.org/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of West Palm Beach GIS

`government.usgis_wpbgisportal_w_services.list` · `GET /services` · passed 3/3 live tests, ~67 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_wpbgisportal_w_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Future Land Use (City of West Palm Beach GIS)

`government.usgis_wpbgisportal_w_top2.get` · `GET /services/Planning/FutureLandUse/MapServer/0/query` · passed 3/3 live tests, ~429 ms

Future Land Use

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
  "action": "government.usgis_wpbgisportal_w_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Street Lights (City of West Palm Beach GIS)

`government.usgis_wpbgisportal_w_top3.get` · `GET /services/Transportation/Streetlights/MapServer/0/query` · passed 3/3 live tests, ~1237 ms

Streetlight locations in the City of West Palm Beach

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
  "action": "government.usgis_wpbgisportal_w_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://wpbgisportal.wpb.org.

## Not used

- `/services/Land/WPB_Municipal_Boundary/FeatureServer/0/query`: failed live test: timeout

