# gis.penndot.gov

Public records and map data published by gis.penndot.gov in the United States: Pennsylvania Power Outages, PA State Roads, PA Local Roads.

- **Category:** government
- **Website:** https://gis.penndot.gov/arcgis/rest/services
- **API:** https://gis.penndot.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.penndot.gov

`government.usgis_gis_penndot_services.list` · `GET /services` · passed 3/3 live tests, ~457 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_penndot_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Pennsylvania Power Outages (gis.penndot.gov)

`government.usgis_gis_penndot_top1.get` · `GET /services/poweroutages/papoweroutages/FeatureServer/0/query` · passed 3/3 live tests, ~64 ms

Pennsylvania Power Outages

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
  "action": "government.usgis_gis_penndot_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### PA State Roads (gis.penndot.gov)

`government.usgis_gis_penndot_top2.get` · `GET /services/opendata/roadwaysegments/MapServer/0/query` · passed 3/3 live tests, ~190 ms

Pennsylvania State Roads from the PennDOT Open Data Portal.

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
  "action": "government.usgis_gis_penndot_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### PA Local Roads (gis.penndot.gov)

`government.usgis_gis_penndot_top3.get` · `GET /services/opendata/pennsylvanialocalroads/MapServer/0/query` · passed 3/3 live tests, ~409 ms

Pennsylvania Local Roads from the PennDOT Open Data Portal.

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
  "action": "government.usgis_gis_penndot_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.penndot.gov.

