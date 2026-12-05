# NYS DOT

Public records and map data published by NYS DOT in the United States: Upland Facilites Of Interest (DAR and current NYSDEC Data), NYS Rail Lines, Railroads.

- **Category:** government
- **Website:** https://services3.arcgis.com/sWOFQF0OJXqBaDLq/arcgis/rest/services
- **API:** https://services3.arcgis.com/sWOFQF0OJXqBaDLq/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by NYS DOT

`government.usgis_nys_dot_swofqf_services.list` · `GET /services` · passed 3/3 live tests, ~343 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_nys_dot_swofqf_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Upland Facilites Of Interest (DAR and current NYSDEC Data) (NYS DOT)

`government.usgis_nys_dot_swofqf_top1.get` · `GET /services/Upland_Facilites/FeatureServer/0/query` · passed 3/3 live tests, ~88 ms

To identify the geographic areas which are subject to one of the Division of Remediation's programs.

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
  "action": "government.usgis_nys_dot_swofqf_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NYS Rail Lines (NYS DOT)

`government.usgis_nys_dot_swofqf_top2.get` · `GET /services/NYS_Rail_Lines/FeatureServer/0/query` · passed 3/3 live tests, ~112 ms

Active and inactive railroad lines in New York State.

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
  "action": "government.usgis_nys_dot_swofqf_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Railroads (NYS DOT)

`government.usgis_nys_dot_swofqf_top3.get` · `GET /services/Railroads/FeatureServer/0/query` · passed 3/3 live tests, ~700 ms

Active and inactive railroad lines in New York State.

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
  "action": "government.usgis_nys_dot_swofqf_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by NYS DOT

`government.usgis_nys_dot_swofqf_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~35 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Upland_Facilites"` |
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
  "action": "government.usgis_nys_dot_swofqf_rows.get",
  "inputs": {
    "service": "Upland_Facilites",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

