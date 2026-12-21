# U.S. Census Bureau.

Public records and map data published by U.S. Census Bureau. in the United States: Service Change Final Edits WFL1, NLParcels 2018, Civic Facilities.

- **Category:** government
- **Website:** https://services2.arcgis.com/rp0R3ANPwsAdELpS/arcgis/rest/services
- **API:** https://services2.arcgis.com/rp0R3ANPwsAdELpS/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by U.S. Census Bureau

`government.usgis_u_s_census_bur_services.list` · `GET /services` · passed 3/3 live tests, ~768 ms

List the map data services published by U.S. Census Bureau.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_u_s_census_bur_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Service Change Final Edits WFL1 (U.S. Census Bureau.)

`government.usgis_u_s_census_bur_top1.get` · `GET /services/Service_Change_Final_Edits_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~96 ms

Service Change Final Edits WFL1, published by U.S. Census Bureau.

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
  "action": "government.usgis_u_s_census_bur_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NLParcels 2018 (U.S. Census Bureau.)

`government.usgis_u_s_census_bur_top2.get` · `GET /services/NLParcels_2018/FeatureServer/0/query` · passed 3/3 live tests, ~88 ms

Graphic representation of all taxable parcels in Tri-County, Florida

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
  "action": "government.usgis_u_s_census_bur_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Civic Facilities (U.S. Census Bureau.)

`government.usgis_u_s_census_bur_top3.get` · `GET /services/Civic_Facilities/FeatureServer/24/query` · passed 3/3 live tests, ~118 ms

Civic Facilities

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
  "action": "government.usgis_u_s_census_bur_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by U.S. Census Bureau

`government.usgis_u_s_census_bur_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~8 ms

Get rows from any data layer published by U.S. Census Bureau.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Service_Change_Final_Edits_WFL1"` |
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
  "action": "government.usgis_u_s_census_bur_rows.get",
  "inputs": {
    "service": "Service_Change_Final_Edits_WFL1",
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

