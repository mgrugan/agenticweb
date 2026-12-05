# Assessor's Office

Public records and map data published by Assessor's Office in the United States: Land Grants Sandoval County, Rio Rancho Units, Reservation Boundaries.

- **Category:** government
- **Website:** https://services3.arcgis.com/CkhxOCyQmitz4nLa/arcgis/rest/services
- **API:** https://services3.arcgis.com/CkhxOCyQmitz4nLa/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Assessor's Office

`government.usgis_assessor_s_off_services.list` · `GET /services` · passed 3/3 live tests, ~155 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_assessor_s_off_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Land Grants Sandoval County (Assessor's Office)

`government.usgis_assessor_s_off_top1.get` · `GET /services/Land_Grants_Sandoval_County/FeatureServer/0/query` · passed 3/3 live tests, ~229 ms

Sandoval County land Grant areas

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
  "action": "government.usgis_assessor_s_off_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Rio Rancho Units (Assessor's Office)

`government.usgis_assessor_s_off_top2.get` · `GET /services/Rio_Rancho_Units/FeatureServer/0/query` · passed 3/3 live tests, ~167 ms

Rio Rancho Unit boundaries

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
  "action": "government.usgis_assessor_s_off_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Reservation Boundaries (Assessor's Office)

`government.usgis_assessor_s_off_top3.get` · `GET /services/Reservation_Boundaries/FeatureServer/0/query` · passed 3/3 live tests, ~230 ms

Reservation Boundaries For Sandoval County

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
  "action": "government.usgis_assessor_s_off_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Assessor's Office

`government.usgis_assessor_s_off_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~190 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Land_Grants_Sandoval_County"` |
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
  "action": "government.usgis_assessor_s_off_rows.get",
  "inputs": {
    "service": "Land_Grants_Sandoval_County",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

