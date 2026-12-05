# Nashville Planning Department Assessor of Property

Public records and map data published by Nashville Planning Department Assessor of Property in the United States: Metro Water Services - Service Outages, Davidson County Boundary, Greenways.

- **Category:** government
- **Website:** https://services2.arcgis.com/HdTo6HJqh92wn4D8/arcgis/rest/services
- **API:** https://services2.arcgis.com/HdTo6HJqh92wn4D8/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Nashville Planning Department Assesso…

`government.usgis_nashville_plan_services.list` · `GET /services` · passed 3/3 live tests, ~1342 ms

List the map data services published by Nashville Planning Department Assessor of Property

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_nashville_plan_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Metro Water Services - Service Outages (Nashville Planning Department Assesso…

`government.usgis_nashville_plan_top1.get` · `GET /services/Metro_Water_Services_Outages_Feature_Layer_view2/FeatureServer/0/query` · passed 3/3 live tests, ~60 ms

Metro Water Services - Service Outages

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
  "action": "government.usgis_nashville_plan_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Davidson County Boundary (Nashville Planning Department Assessor of Property)

`government.usgis_nashville_plan_top2.get` · `GET /services/Davidson_County_Boundary_1/FeatureServer/0/query` · passed 3/3 live tests, ~88 ms

The boundary of Davidson County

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
  "action": "government.usgis_nashville_plan_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Greenways (Nashville Planning Department Assessor of Property)

`government.usgis_nashville_plan_top3.get` · `GET /services/Greenways_View/FeatureServer/5/query` · passed 3/3 live tests, ~144 ms

Greenways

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
  "action": "government.usgis_nashville_plan_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Nashville Planning Department Asses…

`government.usgis_nashville_plan_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~35 ms

Get rows from any data layer published by Nashville Planning Department Assessor of Property

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Metro_Water_Services_Outages_Feature_Layer_view2"` |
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
  "action": "government.usgis_nashville_plan_rows.get",
  "inputs": {
    "service": "Metro_Water_Services_Outages_Feature_Layer_view2",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

