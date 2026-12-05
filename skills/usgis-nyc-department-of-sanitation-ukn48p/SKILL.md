# NYC Department of Sanitation

Public records and map data published by NYC Department of Sanitation in the United States: DOE Meal Hubs (COVID-19), NYC Grocery Stores, NYC Greenmarkets/Farmers Markets.

- **Category:** government
- **Website:** https://services.arcgis.com/uKN48PkxmWiqJM9q/arcgis/rest/services
- **API:** https://services.arcgis.com/uKN48PkxmWiqJM9q/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by NYC Department of Sanitation

`government.usgis_nyc_department_services.list` · `GET /services` · passed 3/3 live tests, ~325 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_nyc_department_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### DOE Meal Hubs (COVID-19) (NYC Department of Sanitation)

`government.usgis_nyc_department_top1.get` · `GET /services/DOE_active_hub/FeatureServer/0/query` · passed 3/3 live tests, ~174 ms

DOE meal hubs sites (Grab and Go) for the COVID-19 response in NYC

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
  "action": "government.usgis_nyc_department_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NYC Grocery Stores (NYC Department of Sanitation)

`government.usgis_nyc_department_top2.get` · `GET /services/NYC_GroceryStores/FeatureServer/0/query` · passed 3/3 live tests, ~163 ms

Grocery store and supermarket locations in New York City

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
  "action": "government.usgis_nyc_department_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NYC Greenmarkets/Farmers Markets (NYC Department of Sanitation)

`government.usgis_nyc_department_top3.get` · `GET /services/COVID19_Greenmarkets/FeatureServer/0/query` · passed 3/3 live tests, ~173 ms

GrowNYC greenmarkets, and farmers markets in New York City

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
  "action": "government.usgis_nyc_department_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by NYC Department of Sanitation

`government.usgis_nyc_department_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~123 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"DOE_active_hub"` |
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
  "action": "government.usgis_nyc_department_rows.get",
  "inputs": {
    "service": "DOE_active_hub",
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

