# gisago.mcgi.state.mi.us

Public records and map data published by gisago.mcgi.state.mi.us in the United States: HRSA Grants VA, Medicare and Medicaid Healthcare Facilities, HRSA Health Indicators.

- **Category:** government
- **Website:** https://services1.arcgis.com/fcrLbZIfZI20fNqr/arcgis/rest/services
- **API:** https://services1.arcgis.com/fcrLbZIfZI20fNqr/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gisago.mcgi.state.mi.us

`government.usgis_gisago_mcgi_st_services.list` · `GET /services` · passed 3/3 live tests, ~1735 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gisago_mcgi_st_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### HRSA Grants VA (gisago.mcgi.state.mi.us)

`government.usgis_gisago_mcgi_st_top1.get` · `GET /services/HRSA_Grants_VA/FeatureServer/0/query` · passed 3/3 live tests, ~159 ms

HRSA Grants in Virginia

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
  "action": "government.usgis_gisago_mcgi_st_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Medicare and Medicaid Healthcare Facilities (gisago.mcgi.state.mi.us)

`government.usgis_gisago_mcgi_st_top2.get` · `GET /services/CMS_Medicare_Medicaid_Healthcare_Facilities/FeatureServer/0/query` · passed 3/3 live tests, ~98 ms

All healthcare centers accepting Medicare and Medicaid in DC, Maryland, and Virginia.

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
  "action": "government.usgis_gisago_mcgi_st_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### HRSA Health Indicators (gisago.mcgi.state.mi.us)

`government.usgis_gisago_mcgi_st_top3.get` · `GET /services/HRSA_Health_Indicators/FeatureServer/0/query` · passed 3/3 live tests, ~123 ms

HRSA health demo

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
  "action": "government.usgis_gisago_mcgi_st_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by gisago.mcgi.state.mi.us

`government.usgis_gisago_mcgi_st_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~55 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"HRSA_Grants_VA"` |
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
  "action": "government.usgis_gisago_mcgi_st_rows.get",
  "inputs": {
    "service": "HRSA_Grants_VA",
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

