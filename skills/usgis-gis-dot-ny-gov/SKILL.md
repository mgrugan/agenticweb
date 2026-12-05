# gis.dot.ny.gov

Public records and map data published by gis.dot.ny.gov in the United States: DOT Boundaries, Railroad.

- **Category:** government
- **Website:** https://gis.dot.ny.gov/hostingny/rest/services
- **API:** https://gis.dot.ny.gov/hostingny/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.dot.ny.gov

`government.usgis_gis_dot_ny_services.list` · `GET /services` · passed 3/3 live tests, ~96 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_dot_ny_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### DOT Boundaries (gis.dot.ny.gov)

`government.usgis_gis_dot_ny_top1.get` · `GET /services/Framework/DOT_Boundaries/FeatureServer/0/query` · passed 3/3 live tests, ~95 ms

DOT Boundaries Data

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
  "action": "government.usgis_gis_dot_ny_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Railroad (gis.dot.ny.gov)

`government.usgis_gis_dot_ny_top2.get` · `GET /services/Basemap/MapServer/0/query` · passed 3/3 live tests, ~293 ms

This dataset deplays the paths and locations of active and abandoned railroad lines compiled primarily from orthoimagery and railroad company track charts.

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
  "action": "government.usgis_gis_dot_ny_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.dot.ny.gov.

