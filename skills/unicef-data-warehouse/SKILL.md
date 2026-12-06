# UNICEF Data Warehouse

Child and population indicators for every country (child mortality, nutrition, education, immunisation) from UNICEF's statistical database.

- **Category:** data
- **Website:** https://data.unicef.org/sdmx-api-documentation/
- **API:** https://sdmx.data.unicef.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the available UNICEF datasets

`data.unicef_data_warehous_sdmx.get` · `GET /ws/public/sdmxapi/rest/dataflow/UNICEF` · passed 3/3 live tests, ~229 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `format` | yes | string | `"sdmx-json"` |

Example:

```json
{
  "action": "data.unicef_data_warehous_sdmx.get",
  "inputs": {
    "format": "sdmx-json"
  }
}
```

### Get observations for an indicator series

`data.unicef_data_warehous_indicators.get` · `GET /ws/public/sdmxapi/rest/data/{flow}/{key}` · passed 3/3 live tests, ~172 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `flow` | yes | string | `"UNICEF,CME,1.0"` |
| `key` | yes | string | `"USA.CME_MRY0T4._T"` |
| `format` | yes | string | `"sdmx-json"` |
| `lastNObservations` | yes | integer | `3` |

Example:

```json
{
  "action": "data.unicef_data_warehous_indicators.get",
  "inputs": {
    "flow": "UNICEF,CME,1.0",
    "key": "USA.CME_MRY0T4._T",
    "format": "sdmx-json",
    "lastNObservations": 3
  }
}
```

## Site map

Crawled 1 page(s) on https://data.unicef.org.

