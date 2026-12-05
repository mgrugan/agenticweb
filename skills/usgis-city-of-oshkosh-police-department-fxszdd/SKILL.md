# City of Oshkosh Police Department

Public records and map data published by City of Oshkosh Police Department in the United States: OPD Calls, PD Reporting Areas, MunicipalBoundary.

- **Category:** government
- **Website:** https://services1.arcgis.com/FxsZDd9jOLijkyzz/arcgis/rest/services
- **API:** https://services1.arcgis.com/FxsZDd9jOLijkyzz/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Oshkosh Police Department

`government.usgis_city_of_oshkos_services.list` · `GET /services` · passed 3/3 live tests, ~139 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_oshkos_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### OPD Calls (City of Oshkosh Police Department)

`government.usgis_city_of_oshkos_top1.get` · `GET /services/Crimes/FeatureServer/0/query` · passed 3/3 live tests, ~77 ms

Layer used to track crimes and Display them to the Public.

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
  "action": "government.usgis_city_of_oshkos_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### PD Reporting Areas (City of Oshkosh Police Department)

`government.usgis_city_of_oshkos_top2.get` · `GET /services/PD_Reporting_Areas/FeatureServer/0/query` · passed 3/3 live tests, ~108 ms

Police zones, districts, and reporting areas for the City of Oshkosh Police Department.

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
  "action": "government.usgis_city_of_oshkos_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### MunicipalBoundary (City of Oshkosh Police Department)

`government.usgis_city_of_oshkos_top3.get` · `GET /services/MunicipalBoundary/FeatureServer/0/query` · passed 3/3 live tests, ~106 ms

Forms the corporate boundaries for Winnebago Co., WI.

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
  "action": "government.usgis_city_of_oshkos_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Oshkosh Police Department

`government.usgis_city_of_oshkos_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~54 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Crimes"` |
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
  "action": "government.usgis_city_of_oshkos_rows.get",
  "inputs": {
    "service": "Crimes",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

