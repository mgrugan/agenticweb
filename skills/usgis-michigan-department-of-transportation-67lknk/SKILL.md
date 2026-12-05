# Michigan Department of Transportation

Public records and map data published by Michigan Department of Transportation in the United States: MIRE FDE Data, CS Network 2025, MDOT Roads And Highways 2026 (READ).

- **Category:** government
- **Website:** https://services2.arcgis.com/67lKNkQ2TO1I3lhR/arcgis/rest/services
- **API:** https://services2.arcgis.com/67lKNkQ2TO1I3lhR/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Michigan Department of Transportation

`government.usgis_michigan_depar_services.list` · `GET /services` · passed 3/3 live tests, ~894 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_michigan_depar_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### MIRE FDE Data (Michigan Department of Transportation)

`government.usgis_michigan_depar_top1.get` · `GET /services/MIRE_FDE_Data/FeatureServer/1/query` · passed 3/3 live tests, ~239 ms

Michigan Department of Transportation Model Inventory of Roadway Elements (MIRE) Fundamental Data Elements (FDE) Data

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
  "action": "government.usgis_michigan_depar_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CS Network 2025 (Michigan Department of Transportation)

`government.usgis_michigan_depar_top2.get` · `GET /services/CS_Network_2025_FS/FeatureServer/1/query` · passed 3/3 live tests, ~109 ms

Version 25 (v25) Control Section (CS) Network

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
  "action": "government.usgis_michigan_depar_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### MDOT Roads And Highways 2026 (READ) (Michigan Department of Transportation)

`government.usgis_michigan_depar_top3.get` · `GET /services/MDOT_RH_2026/FeatureServer/0/query` · passed 3/3 live tests, ~84 ms

Version 26 (v26) Roads & Highways (R&H) Centerline Attribution Data Feature Service sourced from MDOT Open Data. Symbolized by road surface type. Read only, open data.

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
  "action": "government.usgis_michigan_depar_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Michigan Department of Transportation

`government.usgis_michigan_depar_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~28 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"MIRE_FDE_Data"` |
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
  "action": "government.usgis_michigan_depar_rows.get",
  "inputs": {
    "service": "MIRE_FDE_Data",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

