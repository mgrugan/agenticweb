# Denton CAD Mapping Department.

Public records and map data published by Denton CAD Mapping Department. in the United States: DNT Proposed Ramp Toll Gentry, DNT Proposed Main Lane Toll Gentry, City EDC Owned Properties.

- **Category:** government
- **Website:** https://services9.arcgis.com/EYTIgi02HN6AuvRN/arcgis/rest/services
- **API:** https://services9.arcgis.com/EYTIgi02HN6AuvRN/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Denton CAD Mapping Department

`government.usgis_denton_cad_map_services.list` · `GET /services` · passed 3/3 live tests, ~169 ms

List the map data services published by Denton CAD Mapping Department.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_denton_cad_map_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### DNT Proposed Ramp Toll Gentry (Denton CAD Mapping Department.)

`government.usgis_denton_cad_map_top1.get` · `GET /services/DNT_Proposed_Ramp_Toll_Gentry/FeatureServer/83/query` · passed 3/3 live tests, ~80 ms

DNT Proposed Ramp Toll Gentry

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
  "action": "government.usgis_denton_cad_map_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### DNT Proposed Main Lane Toll Gentry (Denton CAD Mapping Department.)

`government.usgis_denton_cad_map_top2.get` · `GET /services/DNT_Proposed_Main_Lane_Toll_Gentry/FeatureServer/82/query` · passed 3/3 live tests, ~110 ms

DNT Proposed Main Lane Toll Gentry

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
  "action": "government.usgis_denton_cad_map_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### City EDC Owned Properties (Denton CAD Mapping Department.)

`government.usgis_denton_cad_map_top3.get` · `GET /services/City_EDC_Owned_Properties/FeatureServer/188/query` · passed 3/3 live tests, ~83 ms

City EDC Owned Properties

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
  "action": "government.usgis_denton_cad_map_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Denton CAD Mapping Department

`government.usgis_denton_cad_map_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~37 ms

Get rows from any data layer published by Denton CAD Mapping Department.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"DNT_Proposed_Ramp_Toll_Gentry"` |
| `layer` | yes | integer | `83` |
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
  "action": "government.usgis_denton_cad_map_rows.get",
  "inputs": {
    "service": "DNT_Proposed_Ramp_Toll_Gentry",
    "layer": 83,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services9.arcgis.com.

