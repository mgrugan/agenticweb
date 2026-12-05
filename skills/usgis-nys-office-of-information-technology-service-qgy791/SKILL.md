# NYS Office of Information Technology Services GIS Program Office (GPO)

Public records and map data published by NYS Office of Information Technology Services GIS Program Office (GPO) in the United States: Gunks TimeLapse Jan2019 AGOL, BlackRiverWaterTrail, DRWI Data.

- **Category:** government
- **Website:** https://services5.arcgis.com/Qgy791PwCQvVznG0/arcgis/rest/services
- **API:** https://services5.arcgis.com/Qgy791PwCQvVznG0/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by NYS Office of Information Technology …

`government.usgis_nys_office_of_services.list` · `GET /services` · passed 3/3 live tests, ~548 ms

List the map data services published by NYS Office of Information Technology Services GIS Program Office (GPO)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_nys_office_of_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Gunks TimeLapse Jan2019 AGOL (NYS Office of Information Technology Services G…

`government.usgis_nys_office_of_top1.get` · `GET /services/Gunks_TimeLapse_Jan2019_AGOL/FeatureServer/0/query` · passed 3/3 live tests, ~120 ms

Layers for time-lapse map for OSI Gunks story map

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
  "action": "government.usgis_nys_office_of_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### BlackRiverWaterTrail (NYS Office of Information Technology Services GIS Progr…

`government.usgis_nys_office_of_top2.get` · `GET /services/BlackRiverWaterTrail/FeatureServer/0/query` · passed 3/3 live tests, ~97 ms

Black River Water Trail (Kingstree to Rocky Point)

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
  "action": "government.usgis_nys_office_of_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### DRWI Data (NYS Office of Information Technology Services GIS Program Office (…

`government.usgis_nys_office_of_top3.get` · `GET /services/DRWI_Data_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~103 ms

Map package for DRWPF proposals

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
  "action": "government.usgis_nys_office_of_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by NYS Office of Information Technolog…

`government.usgis_nys_office_of_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~32 ms

Get rows from any data layer published by NYS Office of Information Technology Services GIS Program Office (GPO)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Gunks_TimeLapse_Jan2019_AGOL"` |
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
  "action": "government.usgis_nys_office_of_rows.get",
  "inputs": {
    "service": "Gunks_TimeLapse_Jan2019_AGOL",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

