# Hanover Borough

Public records and map data published by Hanover Borough in the United States: Hanover Borough Boundary, HanoverBorough Roads.

- **Category:** government
- **Website:** https://services6.arcgis.com/0XVchwN04T7ifBD7/arcgis/rest/services
- **API:** https://services6.arcgis.com/0XVchwN04T7ifBD7/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Hanover Borough

`government.usgis_hanover_boroug_services.list` · `GET /services` · passed 3/3 live tests, ~151 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_hanover_boroug_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Hanover Borough Boundary (Hanover Borough)

`government.usgis_hanover_boroug_top1.get` · `GET /services/Hanover_Borough_Boundary/FeatureServer/0/query` · passed 3/3 live tests, ~116 ms

A polygon representation of the Borough of Hanover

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
  "action": "government.usgis_hanover_boroug_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### HanoverBorough Roads (Hanover Borough)

`government.usgis_hanover_boroug_top2.get` · `GET /services/HanoverBorough_Roads/FeatureServer/0/query` · passed 3/3 live tests, ~177 ms

Hanover Borough Roads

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
  "action": "government.usgis_hanover_boroug_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Hanover Borough

`government.usgis_hanover_boroug_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~34 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Hanover_Borough_Boundary"` |
| `layer` | yes | integer | `0` |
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
  "action": "government.usgis_hanover_boroug_rows.get",
  "inputs": {
    "service": "Hanover_Borough_Boundary",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

