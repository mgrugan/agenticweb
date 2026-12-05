# Pottawattamie County GIS

Public records and map data published by Pottawattamie County GIS in the United States: submissions311 external testing, completed311 external testing, invalid311 external testing.

- **Category:** government
- **Website:** https://services7.arcgis.com/HClvrLZ0A9RUvy20/arcgis/rest/services
- **API:** https://services7.arcgis.com/HClvrLZ0A9RUvy20/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Pottawattamie County GIS

`government.usgis_pottawattamie_services.list` · `GET /services` · passed 3/3 live tests, ~188 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_pottawattamie_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Submissions311 external testing (Pottawattamie County GIS)

`government.usgis_pottawattamie_top1.get` · `GET /services/submissions311_external_testing/FeatureServer/1/query` · passed 3/3 live tests, ~111 ms

Featureclass for the City of Council Bluffs Mayor’s 311 Submissions — External Review Process (Testing)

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
  "action": "government.usgis_pottawattamie_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Completed311 external testing (Pottawattamie County GIS)

`government.usgis_pottawattamie_top2.get` · `GET /services/completed311_external_testing/FeatureServer/0/query` · passed 3/3 live tests, ~89 ms

Featureclass for the City of Council Bluffs Mayor’s 311 Completed Requests - External review process (Testing)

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
  "action": "government.usgis_pottawattamie_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Invalid311 external testing (Pottawattamie County GIS)

`government.usgis_pottawattamie_top3.get` · `GET /services/invalid311_external_testing/FeatureServer/0/query` · passed 3/3 live tests, ~107 ms

Featureclass for the City of Council Bluffs Mayor's Invalid 311 Submissions - External Review Process (Testing)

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
  "action": "government.usgis_pottawattamie_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Pottawattamie County GIS

`government.usgis_pottawattamie_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~35 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"submissions311_external_testing"` |
| `layer` | yes | integer | `1` |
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
  "action": "government.usgis_pottawattamie_rows.get",
  "inputs": {
    "service": "submissions311_external_testing",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services7.arcgis.com.

