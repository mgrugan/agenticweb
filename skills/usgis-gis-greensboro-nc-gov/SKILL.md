# gis.greensboro-nc.gov

Public records and map data published by gis.greensboro-nc.gov in the United States: People & Culture - Current Employee Salaries, City of Greensboro City Limits.

- **Category:** government
- **Website:** https://gis.greensboro-nc.gov/arcgis/rest/services
- **API:** https://gis.greensboro-nc.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.greensboro-nc.gov

`government.usgis_gis_greensboro_services.list` · `GET /services` · passed 3/3 live tests, ~305 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_greensboro_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### People & Culture - Current Employee Salaries (gis.greensboro-nc.gov)

`government.usgis_gis_greensboro_top1.get` · `GET /services/OpenGateCity/OpenData_HRES_DS/MapServer/0/query` · passed 3/3 live tests, ~213 ms

Current City employee Salaries as of the close of the last pay period.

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
  "action": "government.usgis_gis_greensboro_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### City of Greensboro City Limits (gis.greensboro-nc.gov)

`government.usgis_gis_greensboro_top2.get` · `GET /services/OpenGateCity/OpenGateCityLaunch/MapServer/0/query` · passed 3/3 live tests, ~157 ms

City of Greensboro City Limits, published by gis.greensboro-nc.gov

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
  "action": "government.usgis_gis_greensboro_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.greensboro-nc.gov.

