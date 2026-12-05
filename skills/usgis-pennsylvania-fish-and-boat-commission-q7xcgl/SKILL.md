# Pennsylvania Fish and Boat Commission

Public records and map data published by Pennsylvania Fish and Boat Commission in the United States: LRTP Web Layers, District Magistrate Regions, Muncy Historic Properties.

- **Category:** government
- **Website:** https://services1.arcgis.com/Q7XcgLda0NfPhQdI/arcgis/rest/services
- **API:** https://services1.arcgis.com/Q7XcgLda0NfPhQdI/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Pennsylvania Fish and Boat Commission

`government.usgis_pennsylvania_f_services.list` · `GET /services` · passed 3/3 live tests, ~177 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_pennsylvania_f_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### LRTP Web Layers (Pennsylvania Fish and Boat Commission)

`government.usgis_pennsylvania_f_top1.get` · `GET /services/LRTP_Web_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~268 ms

Display map layers for the Williamsport Area Transportation Study (WATS) Metropolitan Planning Organization (MPO) interactive Long Range Transportation Plan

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
  "action": "government.usgis_pennsylvania_f_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### District Magistrate Regions (Pennsylvania Fish and Boat Commission)

`government.usgis_pennsylvania_f_top2.get` · `GET /services/District_Magistrate_Regions/FeatureServer/18/query` · passed 3/3 live tests, ~137 ms

The current district magistrate jurisdictional regions in Lycoming County, PA.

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
  "action": "government.usgis_pennsylvania_f_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Muncy Historic Properties (Pennsylvania Fish and Boat Commission)

`government.usgis_pennsylvania_f_top3.get` · `GET /services/Muncy_Historic_Properties/FeatureServer/0/query` · passed 3/3 live tests, ~161 ms

Aggregated historical properties within the Borough of Muncy, Lycoming County, Pennsylvania.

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
  "action": "government.usgis_pennsylvania_f_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Pennsylvania Fish and Boat Commission

`government.usgis_pennsylvania_f_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~84 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"LRTP_Web_WFL1"` |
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
  "action": "government.usgis_pennsylvania_f_rows.get",
  "inputs": {
    "service": "LRTP_Web_WFL1",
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

