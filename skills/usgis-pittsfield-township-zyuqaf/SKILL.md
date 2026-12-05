# Pittsfield Township

Public records and map data published by Pittsfield Township in the United States: TownshipBoundary, Voting.

- **Category:** government
- **Website:** https://services1.arcgis.com/ZyuQAFDZ3HsELH0k/arcgis/rest/services
- **API:** https://services1.arcgis.com/ZyuQAFDZ3HsELH0k/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Pittsfield Township

`government.usgis_pittsfield_tow_services.list` · `GET /services` · passed 3/3 live tests, ~125 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_pittsfield_tow_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### TownshipBoundary (Pittsfield Township)

`government.usgis_pittsfield_tow_top1.get` · `GET /services/TownshipBoundary/FeatureServer/62/query` · passed 3/3 live tests, ~130 ms

Municipal boundary for the Pittsfield Township.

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
  "action": "government.usgis_pittsfield_tow_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Voting (Pittsfield Township)

`government.usgis_pittsfield_tow_top2.get` · `GET /services/Voting/FeatureServer/0/query` · passed 3/3 live tests, ~101 ms

Elections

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
  "action": "government.usgis_pittsfield_tow_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Pittsfield Township

`government.usgis_pittsfield_tow_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~38 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"TownshipBoundary"` |
| `layer` | yes | integer | `62` |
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
  "action": "government.usgis_pittsfield_tow_rows.get",
  "inputs": {
    "service": "TownshipBoundary",
    "layer": 62,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

