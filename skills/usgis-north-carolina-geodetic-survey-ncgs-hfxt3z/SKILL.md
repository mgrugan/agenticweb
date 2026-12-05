# North Carolina Geodetic Survey (NCGS)

Public records and map data published by North Carolina Geodetic Survey (NCGS) in the United States: Catawba Co Urban Thoroughfares (Lowercase), Greenway Microtransit Zone WFL1, WPHG Analysis Boundaries.

- **Category:** government
- **Website:** https://services1.arcgis.com/HFXT3ZVvUhhNGNnw/arcgis/rest/services
- **API:** https://services1.arcgis.com/HFXT3ZVvUhhNGNnw/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by North Carolina Geodetic Survey (NCGS)

`government.usgis_north_carolina_services.list` · `GET /services` · passed 3/3 live tests, ~248 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_north_carolina_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Greenway Microtransit Zone WFL1 (North Carolina Geodetic Survey (NCGS))

`government.usgis_north_carolina_top2.get` · `GET /services/Greenway_Microtransit_Zone_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~96 ms

Map of Caldwell Counties Greenway Transit Microtransit Zone.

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
  "action": "government.usgis_north_carolina_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### WPHG Analysis Boundaries (North Carolina Geodetic Survey (NCGS))

`government.usgis_north_carolina_top3.get` · `GET /services/Analysis_Boundaries/FeatureServer/0/query` · passed 3/3 live tests, ~142 ms

Municipal and small area plan (SAP) boundaries used to measure the housing developability of their jurisdiction.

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
  "action": "government.usgis_north_carolina_top3.get",
  "inputs": {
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

- `/services/Catawba_Co_Urban_Thoroughfares/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

