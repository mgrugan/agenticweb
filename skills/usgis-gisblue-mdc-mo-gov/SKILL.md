# gisblue.mdc.mo.gov

Public records and map data published by gisblue.mdc.mo.gov in the United States: Fish Attractor Heat Map, Fire Reporting Dashboard, MOFEP2011Treatment.

- **Category:** government
- **Website:** https://gisblue.mdc.mo.gov/arcgis/rest/services
- **API:** https://gisblue.mdc.mo.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gisblue.mdc.mo.gov

`government.usgis_gisblue_mdc_mo_services.list` · `GET /services` · passed 3/3 live tests, ~61 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gisblue_mdc_mo_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Fish Attractor Heat Map (gisblue.mdc.mo.gov)

`government.usgis_gisblue_mdc_mo_top1.get` · `GET /services/Aquatic/MO_Fishing_Interactive_Map/MapServer/0/query` · passed 3/3 live tests, ~60 ms

Fish Attractor Heat Map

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
  "action": "government.usgis_gisblue_mdc_mo_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Fire Reporting Dashboard (gisblue.mdc.mo.gov)

`government.usgis_gisblue_mdc_mo_top2.get` · `GET /services/Forestry/MDC_Fire_Reporting_Dashboard/FeatureServer/0/query` · passed 3/3 live tests, ~238 ms

Feature Service created to act as a source for the Fire Reporting Dashboard. Fire Reporting Dashboard that is to be incorporated into the Fire Reporting website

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
  "action": "government.usgis_gisblue_mdc_mo_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### MOFEP2011Treatment (gisblue.mdc.mo.gov)

`government.usgis_gisblue_mdc_mo_top3.get` · `GET /services/Land_Cover/MOFEP/MapServer/0/query` · passed 3/3 live tests, ~289 ms

2011 Treatment Areas for the Missouri Ozark Forest Ecosystem Project (MOFEP) .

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
  "action": "government.usgis_gisblue_mdc_mo_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gisblue.mdc.mo.gov.

