# gis.dover.de.us

Public records and map data published by gis.dover.de.us in the United States: Recycling Zones, Voting District 1.

- **Category:** government
- **Website:** https://gis.dover.de.us/arcgis/rest/services
- **API:** https://gis.dover.de.us/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.dover.de.us

`government.usgis_gis_dover_us_services.list` · `GET /services` · passed 3/3 live tests, ~149 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_dover_us_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Recycling Zones (gis.dover.de.us)

`government.usgis_gis_dover_us_top1.get` · `GET /services/General_Fund/MapServer/0/query` · passed 3/3 live tests, ~131 ms

Recycling Zones, published by gis.dover.de.us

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
  "action": "government.usgis_gis_dover_us_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Voting District 1 (gis.dover.de.us)

`government.usgis_gis_dover_us_top2.get` · `GET /services/Election_District_1/MapServer/0/query` · passed 3/3 live tests, ~159 ms

Voting District 1, published by gis.dover.de.us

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
  "action": "government.usgis_gis_dover_us_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.dover.de.us.

