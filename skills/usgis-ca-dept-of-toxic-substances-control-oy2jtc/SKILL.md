# CA Dept. of Toxic Substances Control

Public records and map data published by CA Dept. of Toxic Substances Control in the United States: Hazardous Waste Tracking System - Active Transporters, DTSC Brownfields Regions, Camp Fire Parcel Layer Public View.

- **Category:** government
- **Website:** https://services3.arcgis.com/Oy2JTCD10wkoelxS/arcgis/rest/services
- **API:** https://services3.arcgis.com/Oy2JTCD10wkoelxS/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by CA Dept. of Toxic Substances Control

`government.usgis_ca_dept_of_tox_services.list` · `GET /services` · passed 3/3 live tests, ~280 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_ca_dept_of_tox_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### DTSC Brownfields Regions (CA Dept. of Toxic Substances Control)

`government.usgis_ca_dept_of_tox_top2.get` · `GET /services/DTSC_Brownfields_Regions/FeatureServer/0/query` · passed 3/3 live tests, ~132 ms

DTSC Brownfields Regional Contacts. Updated 7/3/2023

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
  "action": "government.usgis_ca_dept_of_tox_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Camp Fire Parcel Layer Public View (CA Dept. of Toxic Substances Control)

`government.usgis_ca_dept_of_tox_top3.get` · `GET /services/Camp_Fire_Parcel_Layer_Public_View/FeatureServer/0/query` · passed 3/3 live tests, ~212 ms

Camp Fire Parcel Layer for Public Consumption, refreshed daily.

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
  "action": "government.usgis_ca_dept_of_tox_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

## Not used

- `/services/TempGDB_gdb/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

