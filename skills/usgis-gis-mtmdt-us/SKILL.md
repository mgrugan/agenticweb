# Montana Department of Transportation

Public records and map data published by Montana Department of Transportation in the United States: Montana Reference Markers, Montana CCS Sites, Montana Off-System Routes.

- **Category:** government
- **Website:** https://gis.mtmdt.us/server/rest/services
- **API:** https://gis.mtmdt.us/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Montana Department of Transportation

`government.usgis_gis_mtmdt_us_services.list` · `GET /services` · passed 3/3 live tests, ~573 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_mtmdt_us_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Montana CCS Sites (Montana Department of Transportation)

`government.usgis_gis_mtmdt_us_top2.get` · `GET /services/MDTGIS/Traffic/FeatureServer/1/query` · passed 3/3 live tests, ~106 ms

Montana Continuous Count Station (CCS) Sites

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
  "action": "government.usgis_gis_mtmdt_us_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Montana Off-System Routes (Montana Department of Transportation)

`government.usgis_gis_mtmdt_us_top3.get` · `GET /services/MDTGIS/Routes/MapServer/0/query` · passed 3/3 live tests, ~244 ms

Montana Off-System Routes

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
  "action": "government.usgis_gis_mtmdt_us_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.mtmdt.us.

## Not used

- `/services/MDTGIS/Reference_Marker/MapServer/0/query`: failed live test: site returned an error

