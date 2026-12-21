# FEMA

Public records and map data published by FEMA in the United States: Imap 2020A, DFIRM Hazard Areas as of October 2020, Cell Towers.

- **Category:** government
- **Website:** https://services.arcgis.com/xEgvNONu6FbcEW52/arcgis/rest/services
- **API:** https://services.arcgis.com/xEgvNONu6FbcEW52/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by FEMA

`government.usgis_fema_xegvno_services.list` · `GET /services` · passed 3/3 live tests, ~288 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_fema_xegvno_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Imap 2020A (FEMA)

`government.usgis_fema_xegvno_top1.get` · `GET /services/Imap_2020A/FeatureServer/1/query` · passed 3/3 live tests, ~105 ms

City of Groveland, Groveland, Groveland FL,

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
  "action": "government.usgis_fema_xegvno_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### DFIRM Hazard Areas as of October 2020 (FEMA)

`government.usgis_fema_xegvno_top2.get` · `GET /services/DFIRM_Hazard_Areas___as_of_October_2020/FeatureServer/0/query` · passed 3/3 live tests, ~182 ms

The FIRM is the basis for floodplain management, mitigation, and insurance activities for the National Flood Insurance Program (NFIP). Insurance applications include enforcement of the mandatory purchase requirement of the Flood Disaster Protection Act, which "... requires the purchase of flood insu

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
  "action": "government.usgis_fema_xegvno_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Cell Towers (FEMA)

`government.usgis_fema_xegvno_top3.get` · `GET /services/Cell_Towers/FeatureServer/1/query` · passed 3/3 live tests, ~113 ms

Serve as base information for use in GIS systems for general planning, analytical, and research purposes. It is not intended for engineering work or to legally define reservation boundaries, FCC licensee data or FCC market boundaries.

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
  "action": "government.usgis_fema_xegvno_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by FEMA

`government.usgis_fema_xegvno_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~9 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Imap_2020A"` |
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
  "action": "government.usgis_fema_xegvno_rows.get",
  "inputs": {
    "service": "Imap_2020A",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

