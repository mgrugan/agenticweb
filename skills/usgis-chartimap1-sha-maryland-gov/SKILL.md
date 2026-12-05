# MDOT SHA CHART

Public records and map data published by MDOT SHA CHART in the United States: Maryland Traffic Cameras (Project Portal), MDOT SHA CHART Traffic Signal Issue, MDOT SHA CHART Active Incident Events.

- **Category:** government
- **Website:** https://chartimap1.sha.maryland.gov/arcgis/rest/services
- **API:** https://chartimap1.sha.maryland.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by MDOT SHA CHART

`government.usgis_chartimap1_sha_services.list` · `GET /services` · passed 3/3 live tests, ~378 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_chartimap1_sha_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Maryland Traffic Cameras (Project Portal) (MDOT SHA CHART)

`government.usgis_chartimap1_sha_top1.get` · `GET /services/CHART/Cameras/MapServer/0/query` · passed 3/3 live tests, ~250 ms

Maryland Traffic Cameras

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
  "action": "government.usgis_chartimap1_sha_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### MDOT SHA CHART Traffic Signal Issue (MDOT SHA CHART)

`government.usgis_chartimap1_sha_top2.get` · `GET /services/CHART/ActionEvents/MapServer/0/query` · passed 3/3 live tests, ~717 ms

MDOT SHA CHART Traffic Signal Issue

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
  "action": "government.usgis_chartimap1_sha_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### MDOT SHA CHART Active Incident Events (MDOT SHA CHART)

`government.usgis_chartimap1_sha_top3.get` · `GET /services/CHART/Incidents/MapServer/0/query` · passed 3/3 live tests, ~261 ms

MDOT SHA CHART Active Incident Events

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
  "action": "government.usgis_chartimap1_sha_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://chartimap1.sha.maryland.gov.

