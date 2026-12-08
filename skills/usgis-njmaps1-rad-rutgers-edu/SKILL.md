# Oak Ridge National Laboratory

Public records and map data published by Oak Ridge National Laboratory in the United States: NJ County Boundaries, CDC SVI 2018 Overall Social Vulnerability, Severe Repetitive Loss Contents Payments.

- **Category:** government
- **Website:** https://njmaps1.rad.rutgers.edu/arcgis/rest/services
- **API:** https://njmaps1.rad.rutgers.edu/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Oak Ridge National Laboratory

`government.usgis_njmaps1_rad_ru_services.list` · `GET /services` · passed 3/3 live tests, ~25 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_njmaps1_rad_ru_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### NJ County Boundaries (Oak Ridge National Laboratory)

`government.usgis_njmaps1_rad_ru_top1.get` · `GET /services/Political/NJ_Political_Boundaries/MapServer/0/query` · passed 3/3 live tests, ~35 ms

Boundaries of NJ counties.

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
  "action": "government.usgis_njmaps1_rad_ru_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CDC SVI 2018 Overall Social Vulnerability (Oak Ridge National Laboratory)

`government.usgis_njmaps1_rad_ru_top2.get` · `GET /services/Demographics/SVIOverall/MapServer/0/query` · passed 3/3 live tests, ~50 ms

Ranking of overall social vulnerability by census tract. A higher ranking indicates higher vulnerability.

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
  "action": "government.usgis_njmaps1_rad_ru_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://njmaps1.rad.rutgers.edu.

## Not used

- `/services/Municipal_Flood_Data/Mun_Data_Maps/MapServer/0/query`: failed live test: site returned an error

