# Catawba Lands Conservancy

Public records and map data published by Catawba Lands Conservancy in the United States: US77 EnvFeatures, SC22 100091568 QFS, Improvement Projects.

- **Category:** government
- **Website:** https://services2.arcgis.com/sFujhckYoxsqnpfe/arcgis/rest/services
- **API:** https://services2.arcgis.com/sFujhckYoxsqnpfe/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Catawba Lands Conservancy

`government.usgis_catawba_lands_services.list` · `GET /services` · passed 3/3 live tests, ~966 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_catawba_lands_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### US77 EnvFeatures (Catawba Lands Conservancy)

`government.usgis_catawba_lands_top1.get` · `GET /services/US77_EnvFeatures/FeatureServer/0/query` · passed 3/3 live tests, ~116 ms

Environmental features for public meeting map for TxDOT US77 Odem Area Planning Study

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
  "action": "government.usgis_catawba_lands_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### SC22 100091568 QFS (Catawba Lands Conservancy)

`government.usgis_catawba_lands_top2.get` · `GET /services/SC22_100091568/FeatureServer/0/query` · passed 3/3 live tests, ~106 ms

feature service for public web map/experience builder app. South Carolina DOT. 100091568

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
  "action": "government.usgis_catawba_lands_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Improvement Projects (Catawba Lands Conservancy)

`government.usgis_catawba_lands_top3.get` · `GET /services/Improvement_Projects/FeatureServer/0/query` · passed 3/3 live tests, ~96 ms

Improvement projects in Clark County, Nevada.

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
  "action": "government.usgis_catawba_lands_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Catawba Lands Conservancy

`government.usgis_catawba_lands_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~30 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"US77_EnvFeatures"` |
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
  "action": "government.usgis_catawba_lands_rows.get",
  "inputs": {
    "service": "US77_EnvFeatures",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

