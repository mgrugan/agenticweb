# Department of Health and Human Services

Public records and map data published by Department of Health and Human Services in the United States: New Orleans Hospitals with and without NICU, Clinics in New Orleans, ECE PRGMS NOLA2 WFL1.

- **Category:** government
- **Website:** https://services5.arcgis.com/LZ4OoSCijnlgkZex/arcgis/rest/services
- **API:** https://services5.arcgis.com/LZ4OoSCijnlgkZex/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Department of Health and Human Services

`government.usgis_department_of_services.list` · `GET /services` · passed 3/3 live tests, ~1013 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_department_of_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### New Orleans Hospitals with and without NICU (Department of Health and Human S…

`government.usgis_department_of_top1.get` · `GET /services/Hospitals_Without_NICU_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~709 ms

Information about New Orleans hospitals with and without NICU facilities and without birthing facilities, plus Planned Parenthood location.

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
  "action": "government.usgis_department_of_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Clinics in New Orleans (Department of Health and Human Services)

`government.usgis_department_of_top2.get` · `GET /services/Clinics_in_New_Orleans/FeatureServer/0/query` · passed 3/3 live tests, ~120 ms

This is a layer created to show the locations of federally qualified clinics in the city of New Orleans for the Healthcare Access amp.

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
  "action": "government.usgis_department_of_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### ECE PRGMS NOLA2 WFL1 (Department of Health and Human Services)

`government.usgis_department_of_top3.get` · `GET /services/ECE_PRGMS_NOLA2_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~159 ms

ECE PRGMS IN NOLA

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
  "action": "government.usgis_department_of_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Department of Health and Human Serv…

`government.usgis_department_of_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~701 ms

Get rows from any data layer published by Department of Health and Human Services

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Hospitals_Without_NICU_WFL1"` |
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
  "action": "government.usgis_department_of_rows.get",
  "inputs": {
    "service": "Hospitals_Without_NICU_WFL1",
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

