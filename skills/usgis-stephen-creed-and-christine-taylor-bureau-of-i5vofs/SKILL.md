# Stephen Creed and Christine Taylor Bureau of Ocean Energy Management

Public records and map data published by Stephen Creed and Christine Taylor Bureau of Ocean Energy Management in the United States: Overview Map WFL1, EW LeaseArea.

- **Category:** government
- **Website:** https://services7.arcgis.com/i5VoFSMqaQf0Amd6/arcgis/rest/services
- **API:** https://services7.arcgis.com/i5VoFSMqaQf0Amd6/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Stephen Creed and Christine Taylor Bu…

`government.usgis_stephen_creed_services.list` · `GET /services` · passed 3/3 live tests, ~159 ms

List the map data services published by Stephen Creed and Christine Taylor Bureau of Ocean Energy Management

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_stephen_creed_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Overview Map WFL1 (Stephen Creed and Christine Taylor Bureau of Ocean Energy …

`government.usgis_stephen_creed_top1.get` · `GET /services/Overview_Map_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~117 ms

Overview Map WFL1, published by Stephen Creed and Christine Taylor Bureau of Ocean Energy Management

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
  "action": "government.usgis_stephen_creed_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Stephen Creed and Christine Taylor …

`government.usgis_stephen_creed_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~44 ms

Get rows from any data layer published by Stephen Creed and Christine Taylor Bureau of Ocean Energy Management

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Overview_Map_WFL1"` |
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
  "action": "government.usgis_stephen_creed_rows.get",
  "inputs": {
    "service": "Overview_Map_WFL1",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services7.arcgis.com.

## Not used

- `/services/EW_LeaseArea/FeatureServer/0/query`: failed live test: site returned an error

