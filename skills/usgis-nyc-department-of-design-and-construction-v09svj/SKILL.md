# NYC Department of Design and Construction

Public records and map data published by NYC Department of Design and Construction in the United States: NYC DDC Construction Projects, DDC ACTIVEPROJECTS PUBLIC, NYC DDC Public Building Projects.

- **Category:** government
- **Website:** https://services.arcgis.com/v09SvJE7IY8GgvSx/arcgis/rest/services
- **API:** https://services.arcgis.com/v09SvJE7IY8GgvSx/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by NYC Department of Design and Construc…

`government.usgis_nyc_department_services.list` · `GET /services` · passed 3/3 live tests, ~215 ms

List the map data services published by NYC Department of Design and Construction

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

### NYC DDC Construction Projects (NYC Department of Design and Construction)

`government.usgis_nyc_department_top1.get` · `GET /services/DDC_Construction_Projects/FeatureServer/0/query` · passed 3/3 live tests, ~147 ms

NYC DDC Construction Projects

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

### DDC ACTIVEPROJECTS PUBLIC (NYC Department of Design and Construction)

`government.usgis_nyc_department_top2.get` · `GET /services/DDC_ACTIVEPROJECTS_PUBLIC/FeatureServer/0/query` · passed 3/3 live tests, ~137 ms

DDC Active Project Public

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

### NYC DDC Public Building Projects (NYC Department of Design and Construction)

`government.usgis_nyc_department_top3.get` · `GET /services/NYC_DDC_Public_Building_Projects/FeatureServer/0/query` · passed 3/3 live tests, ~136 ms

New York City Department of Design and Construction (NYC DDC) Public Building Project Locations. This layer was published by Esri for use in the Hub AI Assistant proof of concept.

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

### Get rows from any data layer published by NYC Department of Design and Constr…

`government.usgis_nyc_department_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~46 ms

Get rows from any data layer published by NYC Department of Design and Construction

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"DDC_Construction_Projects"` |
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
    "service": "DDC_Construction_Projects",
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

