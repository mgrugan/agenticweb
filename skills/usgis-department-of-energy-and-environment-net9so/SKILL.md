# Department of Energy and Environment

Public records and map data published by Department of Energy and Environment in the United States: DC COVID-19 Testing Sites, Join Features to COVID 19 Testing Locations DB WFL1 DCGov Testing Locations, DC parcels height5 WSL1.

- **Category:** government
- **Website:** https://services.arcgis.com/neT9SoYxizqTHZPH/arcgis/rest/services
- **API:** https://services.arcgis.com/neT9SoYxizqTHZPH/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Department of Energy and Environment

`government.usgis_department_of_services.list` · `GET /services` · passed 3/3 live tests, ~6396 ms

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

### DC COVID-19 Testing Sites (Department of Energy and Environment)

`government.usgis_department_of_top1.get` · `GET /services/COVID_19_Testing_Locations_DB_WFL1_vw/FeatureServer/0/query` · passed 3/3 live tests, ~77 ms

COVID-19 testing sites in the District of Columbia. More information at https://coronavirus.dc.gov/testing.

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

### Join Features to COVID 19 Testing Locations DB WFL1 DCGov Testing Locations (…

`government.usgis_department_of_top2.get` · `GET /services/Join_Features_to_COVID_19_Testing_Locations_DB_WFL1___DCGov_Testing_Locations/FeatureServer/0/query` · passed 3/3 live tests, ~165 ms

Feature layer generated from Join Features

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

### DC parcels height5 WSL1 (Department of Energy and Environment)

`government.usgis_department_of_top3.get` · `GET /services/DC_parcels_height5_WSL1/FeatureServer/0/query` · passed 3/3 live tests, ~184 ms

Zoning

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

### Get rows from any data layer published by Department of Energy and Environment

`government.usgis_department_of_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~152 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"COVID_19_Testing_Locations_DB_WFL1_vw"` |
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
    "service": "COVID_19_Testing_Locations_DB_WFL1_vw",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

