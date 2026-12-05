# SMUD IT GIS

Public records and map data published by SMUD IT GIS in the United States: Air Quality EVSE, SCI RPM 3 0 Digital Access, SCI 3 0 Reference Data.

- **Category:** government
- **Website:** https://services6.arcgis.com/a0MkDKYk7Z4uxJEW/arcgis/rest/services
- **API:** https://services6.arcgis.com/a0MkDKYk7Z4uxJEW/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by SMUD IT GIS

`government.usgis_smud_it_gis_a0_services.list` · `GET /services` · passed 3/3 live tests, ~109 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_smud_it_gis_a0_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Air Quality EVSE (SMUD IT GIS)

`government.usgis_smud_it_gis_a0_top1.get` · `GET /services/Air_Quality_EVSE/FeatureServer/0/query` · passed 3/3 live tests, ~80 ms

This service contains data provided by the Sacramento Metropolitan Air Quality Management District (SMAQMD) that relates to EV Investment Priority Areas as detailed on the following map: https://smaqmd.maps.arcgis.com/apps/Minimalist/index.html?appid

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
  "action": "government.usgis_smud_it_gis_a0_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### SCI RPM 3 0 Digital Access (SMUD IT GIS)

`government.usgis_smud_it_gis_a0_top2.get` · `GET /services/SCI_RPM_3_0_Digital_Access/FeatureServer/0/query` · passed 3/3 live tests, ~102 ms

Sacramento/SMUD Region Digital Access Service. Created by IT GIS (Justin Cahoon) on 02/08/2024. Source: https://www.cpuc.ca.gov/industries-and-topics/internet-and-phone/broadband-mapping-program/cpuc-annual-collected-broadband-data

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
  "action": "government.usgis_smud_it_gis_a0_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### SCI 3 0 Reference Data (SMUD IT GIS)

`government.usgis_smud_it_gis_a0_top3.get` · `GET /services/SCI_3_0_Reference_Data/FeatureServer/0/query` · passed 3/3 live tests, ~94 ms

SCI Reference Layers for 3.0 (2023)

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
  "action": "government.usgis_smud_it_gis_a0_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by SMUD IT GIS

`government.usgis_smud_it_gis_a0_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~33 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Air_Quality_EVSE"` |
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
  "action": "government.usgis_smud_it_gis_a0_rows.get",
  "inputs": {
    "service": "Air_Quality_EVSE",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

