# Data and layers from Dr. Jane Benson of Murray State University.

Public records and map data published by Data and layers from Dr. Jane Benson of Murray State University. in the United States: TN and Nearby Hospitals, UrgentCareTN And20, HospitalsTN 20mileBuffer v5.

- **Category:** government
- **Website:** https://services5.arcgis.com/ZYK688A64hFRZ5yX/arcgis/rest/services
- **API:** https://services5.arcgis.com/ZYK688A64hFRZ5yX/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Data and layers from Dr. Jane Benson …

`government.usgis_data_and_layer_services.list` · `GET /services` · passed 3/3 live tests, ~3833 ms

List the map data services published by Data and layers from Dr. Jane Benson of Murray State University.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_data_and_layer_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### TN and Nearby Hospitals (Data and layers from Dr. Jane Benson of Murray State…

`government.usgis_data_and_layer_top1.get` · `GET /services/TN_and_Nearby_Hospitals/FeatureServer/0/query` · passed 3/3 live tests, ~127 ms

Hospitals in Tennessee and surrounding states (within 20 miles) (Source: HIFLD - https://hifld-geoplatform.opendata.arcgis.com/)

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
  "action": "government.usgis_data_and_layer_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### UrgentCareTN And20 (Data and layers from Dr. Jane Benson of Murray State Univ…

`government.usgis_data_and_layer_top2.get` · `GET /services/UrgentCareTN_And20/FeatureServer/0/query` · passed 3/3 live tests, ~97 ms

Urgent Care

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
  "action": "government.usgis_data_and_layer_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### HospitalsTN 20mileBuffer v5 (Data and layers from Dr. Jane Benson of Murray S…

`government.usgis_data_and_layer_top3.get` · `GET /services/HospitalsTN_20mileBuffer_v5/FeatureServer/0/query` · passed 3/3 live tests, ~107 ms

Version 5, includes ICU bed counts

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
  "action": "government.usgis_data_and_layer_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Data and layers from Dr. Jane Benso…

`government.usgis_data_and_layer_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~48 ms

Get rows from any data layer published by Data and layers from Dr. Jane Benson of Murray State University.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"TN_and_Nearby_Hospitals"` |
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
  "action": "government.usgis_data_and_layer_rows.get",
  "inputs": {
    "service": "TN_and_Nearby_Hospitals",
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

