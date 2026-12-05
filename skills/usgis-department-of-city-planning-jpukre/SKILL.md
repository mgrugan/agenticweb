# Department of City Planning.

Public records and map data published by Department of City Planning. in the United States: NC Grocery Overview Oct2019 WFL1, NC Grocery Overview WFL1, Grocery Virginia.

- **Category:** government
- **Website:** https://services1.arcgis.com/JPUKRee8mEBfJ0K4/arcgis/rest/services
- **API:** https://services1.arcgis.com/JPUKRee8mEBfJ0K4/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Department of City Planning

`government.usgis_department_of_services.list` · `GET /services` · passed 3/3 live tests, ~1031 ms

List the map data services published by Department of City Planning.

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

### NC Grocery Overview Oct2019 WFL1 (Department of City Planning.)

`government.usgis_department_of_top1.get` · `GET /services/NC_Grocery_Overview_Oct2019_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~145 ms

Grocery overview for the state of North Carolina.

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

### NC Grocery Overview WFL1 (Department of City Planning.)

`government.usgis_department_of_top2.get` · `GET /services/NC_Grocery_Overview_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~142 ms

Grocery overview for North Carolina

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

### Grocery Virginia (Department of City Planning.)

`government.usgis_department_of_top3.get` · `GET /services/Grocery_Virginia/FeatureServer/14/query` · passed 3/3 live tests, ~123 ms

Grocery Stores in Virginia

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

### Get rows from any data layer published by Department of City Planning

`government.usgis_department_of_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~80 ms

Get rows from any data layer published by Department of City Planning.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"NC_Grocery_Overview_Oct2019_WFL1"` |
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
    "service": "NC_Grocery_Overview_Oct2019_WFL1",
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

