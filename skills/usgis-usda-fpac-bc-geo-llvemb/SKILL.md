# USDA-FPAC-BC-GEO

Public records and map data published by USDA-FPAC-BC-GEO in the United States: Local Administrative Areas view, ELRP Eligible Counties, NAIP 2023 Inspection Status Public View Layer.

- **Category:** government
- **Website:** https://services.arcgis.com/LLVEmB8Lsae3Um4s/arcgis/rest/services
- **API:** https://services.arcgis.com/LLVEmB8Lsae3Um4s/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by USDA-FPAC-BC-GEO

`government.usgis_usda_fpac_bc_g_services.list` · `GET /services` · passed 3/3 live tests, ~715 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_usda_fpac_bc_g_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Local Administrative Areas view (USDA-FPAC-BC-GEO)

`government.usgis_usda_fpac_bc_g_top1.get` · `GET /services/Local_Administrative_Areas_view/FeatureServer/1/query` · passed 3/3 live tests, ~193 ms

Local Administrative Areas used for FSA's County Committee Election process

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
  "action": "government.usgis_usda_fpac_bc_g_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### ELRP Eligible Counties (USDA-FPAC-BC-GEO)

`government.usgis_usda_fpac_bc_g_top2.get` · `GET /services/ELRP_Eligible_Counties/FeatureServer/0/query` · passed 3/3 live tests, ~159 ms

The Emergency Livestock Relief Program (ELRP) 2023 and 2024 Flood and Wildfire (FW), is part of the Farm Service Agency’s (FSA) implementation of the Disaster Relief Supplemental Appropriations Act, 2025, Division B of the American Relief Act, 2025 (P.L. 118-158). ELRP 2023 and 2024 FW provides muc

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
  "action": "government.usgis_usda_fpac_bc_g_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NAIP 2023 Inspection Status Public View Layer (USDA-FPAC-BC-GEO)

`government.usgis_usda_fpac_bc_g_top3.get` · `GET /services/NAIP_2023_Inspection_Status_Layer_view/FeatureServer/0/query` · passed 3/3 live tests, ~204 ms

Hosted Feature Layer View used to track NAIP inspection status for 2023.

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
  "action": "government.usgis_usda_fpac_bc_g_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by USDA-FPAC-BC-GEO

`government.usgis_usda_fpac_bc_g_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~165 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Local_Administrative_Areas_view"` |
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
  "action": "government.usgis_usda_fpac_bc_g_rows.get",
  "inputs": {
    "service": "Local_Administrative_Areas_view",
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

