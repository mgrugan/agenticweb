# Dona Ana County Assessor's Office

Public records and map data published by Dona Ana County Assessor's Office in the United States: Dona Ana County Situs Address Points, Mesilla Address Points, City of Anthony New Mexico Address Points.

- **Category:** government
- **Website:** https://services7.arcgis.com/JMIoqakAkedEx0oU/arcgis/rest/services
- **API:** https://services7.arcgis.com/JMIoqakAkedEx0oU/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Dona Ana County Assessor's Office

`government.usgis_dona_ana_count_services.list` · `GET /services` · passed 3/3 live tests, ~201 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_dona_ana_count_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Dona Ana County Situs Address Points (Dona Ana County Assessor's Office)

`government.usgis_dona_ana_count_top1.get` · `GET /services/dacplanning_DBO_Site_Addresses/FeatureServer/0/query` · passed 3/3 live tests, ~83 ms

Point locations of address structures for unincorporated areas of Doña Ana County, NM, supporting emergency dispatch and property management.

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
  "action": "government.usgis_dona_ana_count_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Mesilla Address Points (Dona Ana County Assessor's Office)

`government.usgis_dona_ana_count_top2.get` · `GET /services/Mesilla_Address/FeatureServer/0/query` · passed 3/3 live tests, ~90 ms

Accurate address point locations for structures in the Town of Mesilla, New Mexico, designed for enhanced emergency dispatching and urban management.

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
  "action": "government.usgis_dona_ana_count_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### City of Anthony New Mexico Address Points (Dona Ana County Assessor's Office)

`government.usgis_dona_ana_count_top3.get` · `GET /services/Anthony_Address/FeatureServer/0/query` · passed 3/3 live tests, ~140 ms

This service provides address point locations within the City of Anthony, NM, supporting emergency dispatch and urban management through reliable, up-to-date spatial data.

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
  "action": "government.usgis_dona_ana_count_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Dona Ana County Assessor's Office

`government.usgis_dona_ana_count_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~33 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"dacplanning_DBO_Site_Addresses"` |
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
  "action": "government.usgis_dona_ana_count_rows.get",
  "inputs": {
    "service": "dacplanning_DBO_Site_Addresses",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services7.arcgis.com.

