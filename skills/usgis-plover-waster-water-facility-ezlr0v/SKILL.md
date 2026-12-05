# Plover Waster Water Facility

Public records and map data published by Plover Waster Water Facility in the United States: Service Valves, Mainline Valves, Plover Water Laterals.

- **Category:** government
- **Website:** https://services8.arcgis.com/EzLR0vC4DOzvTZYk/arcgis/rest/services
- **API:** https://services8.arcgis.com/EzLR0vC4DOzvTZYk/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Plover Waster Water Facility

`government.usgis_plover_waster_services.list` · `GET /services` · passed 3/3 live tests, ~125 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_plover_waster_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Service Valves (Plover Waster Water Facility)

`government.usgis_plover_waster_top1.get` · `GET /services/Service_Valves/FeatureServer/0/query` · passed 3/3 live tests, ~184 ms

Plover water service valves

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
  "action": "government.usgis_plover_waster_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Mainline Valves (Plover Waster Water Facility)

`government.usgis_plover_waster_top2.get` · `GET /services/Mainline_Valves/FeatureServer/0/query` · passed 3/3 live tests, ~140 ms

Plover mainline valves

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
  "action": "government.usgis_plover_waster_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Plover Water Laterals (Plover Waster Water Facility)

`government.usgis_plover_waster_top3.get` · `GET /services/Plover_Water_Laterals/FeatureServer/0/query` · passed 3/3 live tests, ~137 ms

Plover Water Laterals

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
  "action": "government.usgis_plover_waster_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Plover Waster Water Facility

`government.usgis_plover_waster_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~142 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Service_Valves"` |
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
  "action": "government.usgis_plover_waster_rows.get",
  "inputs": {
    "service": "Service_Valves",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services8.arcgis.com.

