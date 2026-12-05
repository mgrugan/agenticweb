# Pennsylvania Game Commission

Public records and map data published by Pennsylvania Game Commission in the United States: Phase1 Final WFL1, Pennsylvania Zip Codes, Physiographic Province and Sections.

- **Category:** government
- **Website:** https://services1.arcgis.com/IqEe3YDHhqT8n4KU/arcgis/rest/services
- **API:** https://services1.arcgis.com/IqEe3YDHhqT8n4KU/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Pennsylvania Game Commission

`government.usgis_pennsylvania_g_services.list` · `GET /services` · passed 3/3 live tests, ~3040 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_pennsylvania_g_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Phase1 Final WFL1 (Pennsylvania Game Commission)

`government.usgis_pennsylvania_g_top1.get` · `GET /services/Phase1_Final_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~106 ms

Edited CB boundaries to manage over-enrollment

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
  "action": "government.usgis_pennsylvania_g_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Pennsylvania Zip Codes (Pennsylvania Game Commission)

`government.usgis_pennsylvania_g_top2.get` · `GET /services/zip_code_pa/FeatureServer/0/query` · passed 3/3 live tests, ~122 ms

pa zips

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
  "action": "government.usgis_pennsylvania_g_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Pennsylvania Game Commission

`government.usgis_pennsylvania_g_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~198 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Phase1_Final_WFL1"` |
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
  "action": "government.usgis_pennsylvania_g_rows.get",
  "inputs": {
    "service": "Phase1_Final_WFL1",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

## Not used

- `/services/Phys_Province/FeatureServer/0/query`: failed live test: site returned an error

