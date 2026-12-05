# City of Lincoln

Public records and map data published by City of Lincoln in the United States: Landmark, Lincoln General Plan and Zoning Data.

- **Category:** government
- **Website:** https://services6.arcgis.com/ojAwglArv2d3JM03/arcgis/rest/services
- **API:** https://services6.arcgis.com/ojAwglArv2d3JM03/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Lincoln

`government.usgis_city_of_lincol_services.list` · `GET /services` · passed 3/3 live tests, ~139 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_lincol_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Landmark (City of Lincoln)

`government.usgis_city_of_lincol_top1.get` · `GET /services/Landmark/FeatureServer/0/query` · passed 3/3 live tests, ~114 ms

Landmarks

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
  "action": "government.usgis_city_of_lincol_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Lincoln General Plan and Zoning Data (City of Lincoln)

`government.usgis_city_of_lincol_top2.get` · `GET /services/Lincoln_General_Plan_and_Zoning_Data/FeatureServer/0/query` · passed 3/3 live tests, ~117 ms

This hosted feature service contains City of Lincoln General Plan, Specific Development Plan, General Development Plan, and Zoning Data.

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
  "action": "government.usgis_city_of_lincol_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Lincoln

`government.usgis_city_of_lincol_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~33 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Landmark"` |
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
  "action": "government.usgis_city_of_lincol_rows.get",
  "inputs": {
    "service": "Landmark",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

