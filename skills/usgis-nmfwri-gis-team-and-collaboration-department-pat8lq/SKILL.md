# NMFWRI GIS Team and Collaboration Department

Public records and map data published by NMFWRI GIS Team and Collaboration Department in the United States: Composite Burn Index (CBI) for HPCC Fire, Cerro Pelado Fire Soil Burn Severity, South Fork and Salt Fires Debris Flow 2024.

- **Category:** government
- **Website:** https://services1.arcgis.com/Pat8LQYI0Udhgy4G/arcgis/rest/services
- **API:** https://services1.arcgis.com/Pat8LQYI0Udhgy4G/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by NMFWRI GIS Team and Collaboration Dep…

`government.usgis_nmfwri_gis_tea_services.list` · `GET /services` · passed 3/3 live tests, ~663 ms

List the map data services published by NMFWRI GIS Team and Collaboration Department

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_nmfwri_gis_tea_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Composite Burn Index (CBI) for HPCC Fire (NMFWRI GIS Team and Collaboration D…

`government.usgis_nmfwri_gis_tea_top1.get` · `GET /services/HPCC_CBI_Multipart/FeatureServer/2/query` · passed 3/3 live tests, ~120 ms

Composite Burn Index Data (RAVG) for the HPCC Fire of 2022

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
  "action": "government.usgis_nmfwri_gis_tea_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Cerro Pelado Fire Soil Burn Severity (NMFWRI GIS Team and Collaboration Depar…

`government.usgis_nmfwri_gis_tea_top2.get` · `GET /services/Cerro_Pelado_Fire_Soil_Burn_Severity/FeatureServer/0/query` · passed 3/3 live tests, ~84 ms

USFS BAER Cerro Pelado Fire Soil Burn Severity Published 5-25-22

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
  "action": "government.usgis_nmfwri_gis_tea_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### South Fork and Salt Fires Debris Flow 2024 (NMFWRI GIS Team and Collaboration…

`government.usgis_nmfwri_gis_tea_top3.get` · `GET /services/South_Fork_and_Salt_Fires_Debris_Flow_2024/FeatureServer/0/query` · passed 3/3 live tests, ~92 ms

USGS Post-Fire Debris Flow for the South Fork and Salt Fires (2024) near Ruidoso, NM. Data was downloaded from https://usgs.maps.arcgis.com/apps/dashboards/c09fa874362e48a9afe79432f2efe6fe.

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
  "action": "government.usgis_nmfwri_gis_tea_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by NMFWRI GIS Team and Collaboration D…

`government.usgis_nmfwri_gis_tea_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~60 ms

Get rows from any data layer published by NMFWRI GIS Team and Collaboration Department

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"HPCC_CBI_Multipart"` |
| `layer` | yes | integer | `2` |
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
  "action": "government.usgis_nmfwri_gis_tea_rows.get",
  "inputs": {
    "service": "HPCC_CBI_Multipart",
    "layer": 2,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

