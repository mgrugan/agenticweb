# State of Missouri - OA

Public records and map data published by State of Missouri - OA in the United States: Missouri Veterans Commission Regional Boundaries by County, Veteran Service Officer Location, Missouri Veterans Commission Regional Boundaries.

- **Category:** government
- **Website:** https://services6.arcgis.com/r9ddpXHABk7voAmS/arcgis/rest/services
- **API:** https://services6.arcgis.com/r9ddpXHABk7voAmS/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by State of Missouri - OA

`government.usgis_state_of_misso_services.list` · `GET /services` · passed 3/3 live tests, ~161 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_state_of_misso_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Missouri Veterans Commission Regional Boundaries by County (State of Missouri…

`government.usgis_state_of_misso_top1.get` · `GET /services/Missouri_Veterans_Commission_Regional_Boundaries_by_County/FeatureServer/0/query` · passed 3/3 live tests, ~123 ms

Missouri Veterans Commission regional boundary by county. This layer is used to visualized individual counties that fall within each region.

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
  "action": "government.usgis_state_of_misso_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Veteran Service Officer Location (State of Missouri - OA)

`government.usgis_state_of_misso_top2.get` · `GET /services/Veteran_Service_Officer_Location/FeatureServer/0/query` · passed 3/3 live tests, ~266 ms

Point layer representing the office location for every Missouri Veteran Service Officer. A service officer is a person that help veterans navigate the complexity of such organizations like the VA in order to utilize benefits gained through service to this nation.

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
  "action": "government.usgis_state_of_misso_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Missouri Veterans Commission Regional Boundaries (State of Missouri - OA)

`government.usgis_state_of_misso_top3.get` · `GET /services/Missouri_Veterans_Commission_Regional_Boundaries/FeatureServer/0/query` · passed 3/3 live tests, ~81 ms

Missouri Veterans Commission regional boundaries. This layer is utilized to visualize the various regions effectively, providing clarity on the geographical divisions within each region.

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
  "action": "government.usgis_state_of_misso_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by State of Missouri - OA

`government.usgis_state_of_misso_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~44 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Missouri_Veterans_Commission_Regional_Boundaries_by_County"` |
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
  "action": "government.usgis_state_of_misso_rows.get",
  "inputs": {
    "service": "Missouri_Veterans_Commission_Regional_Boundaries_by_County",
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

