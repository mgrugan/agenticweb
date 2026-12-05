# Mono County GIS

Public records and map data published by Mono County GIS in the United States: Municipal Boundaries, Locations, Network Gaps And Opportunities.

- **Category:** government
- **Website:** https://gis.mono.ca.gov/webgis/rest/services
- **API:** https://gis.mono.ca.gov/webgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Mono County GIS

`government.usgis_gis_mono_ca_services.list` · `GET /services` · passed 3/3 live tests, ~86 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_mono_ca_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Municipal Boundaries (Mono County GIS)

`government.usgis_gis_mono_ca_top1.get` · `GET /services/OpenData/Boundaries/MapServer/20/query` · passed 3/3 live tests, ~110 ms

Municipal Boundaries, published by Mono County GIS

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
  "action": "government.usgis_gis_mono_ca_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Locations (Mono County GIS)

`government.usgis_gis_mono_ca_top2.get` · `GET /services/OpenData/Cartography/MapServer/14/query` · passed 3/3 live tests, ~93 ms

Locations in Mono County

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
  "action": "government.usgis_gis_mono_ca_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Network Gaps And Opportunities (Mono County GIS)

`government.usgis_gis_mono_ca_top3.get` · `GET /services/OpenData/CommunicationPlanning/MapServer/14/query` · passed 3/3 live tests, ~88 ms

Network Gaps And Opportunities, published by Mono County GIS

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
  "action": "government.usgis_gis_mono_ca_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.mono.ca.gov.

