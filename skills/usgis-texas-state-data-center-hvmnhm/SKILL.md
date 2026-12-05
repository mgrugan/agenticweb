# Texas State Data Center

Public records and map data published by Texas State Data Center in the United States: Census2020, MapBook HealthInsurance ACS12, Bexar info.

- **Category:** government
- **Website:** https://services1.arcgis.com/hVMNhMnY75fwfIFy/arcgis/rest/services
- **API:** https://services1.arcgis.com/hVMNhMnY75fwfIFy/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Texas State Data Center

`government.usgis_texas_state_da_services.list` · `GET /services` · passed 3/3 live tests, ~1295 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_texas_state_da_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Census2020 (Texas State Data Center)

`government.usgis_texas_state_da_top1.get` · `GET /services/Census2020/FeatureServer/1/query` · passed 3/3 live tests, ~77 ms

Census2020, Geographies intersected with County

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
  "action": "government.usgis_texas_state_da_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### MapBook HealthInsurance ACS12 (Texas State Data Center)

`government.usgis_texas_state_da_top2.get` · `GET /services/MapBook_HealthInsurance_ACS12/FeatureServer/0/query` · passed 3/3 live tests, ~103 ms

To map percent people with no health insurance in Texas at County and tract level for 2012, using 1 year ACS summary file from US Census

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
  "action": "government.usgis_texas_state_da_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Bexar info (Texas State Data Center)

`government.usgis_texas_state_da_top3.get` · `GET /services/Bexar_info/FeatureServer/0/query` · passed 3/3 live tests, ~74 ms

Demographic and health information for Bexar county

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
  "action": "government.usgis_texas_state_da_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Texas State Data Center

`government.usgis_texas_state_da_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~52 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Census2020"` |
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
  "action": "government.usgis_texas_state_da_rows.get",
  "inputs": {
    "service": "Census2020",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

