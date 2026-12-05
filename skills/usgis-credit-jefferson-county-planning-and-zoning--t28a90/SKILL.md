# Credit Jefferson County Planning and Zoning in any use of this data.

Public records and map data published by Credit Jefferson County Planning and Zoning in any use of this data. in the United States: JEFFCO City2021, UIJC City Mask merge.

- **Category:** government
- **Website:** https://services7.arcgis.com/T28A90X1qY5tyQ6Y/arcgis/rest/services
- **API:** https://services7.arcgis.com/T28A90X1qY5tyQ6Y/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Credit Jefferson County Planning and …

`government.usgis_credit_jeffers_services.list` · `GET /services` · passed 3/3 live tests, ~658 ms

List the map data services published by Credit Jefferson County Planning and Zoning in any use of this data.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_credit_jeffers_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### JEFFCO City2021 (Credit Jefferson County Planning and Zoning in any use of th…

`government.usgis_credit_jeffers_top1.get` · `GET /services/JEFFCO_City2021/FeatureServer/0/query` · passed 3/3 live tests, ~97 ms

A 2021 archive of municipal boundaries in Jefferson County per the "City" feature class published to the County spatial data warehouse. Data was captured on...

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
  "action": "government.usgis_credit_jeffers_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### UIJC City Mask merge (Credit Jefferson County Planning and Zoning in any use …

`government.usgis_credit_jeffers_top2.get` · `GET /services/UIJC_City_Mask_merge/FeatureServer/0/query` · passed 3/3 live tests, ~80 ms

A 2021 archive of municipal boundaries in Jefferson County per the "City" feature class published to the County spatial data warehouse. Data was captured on...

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
  "action": "government.usgis_credit_jeffers_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Credit Jefferson County Planning an…

`government.usgis_credit_jeffers_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~32 ms

Get rows from any data layer published by Credit Jefferson County Planning and Zoning in any use of this data.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"JEFFCO_City2021"` |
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
  "action": "government.usgis_credit_jeffers_rows.get",
  "inputs": {
    "service": "JEFFCO_City2021",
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

