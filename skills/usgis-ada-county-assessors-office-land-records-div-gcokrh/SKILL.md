# Ada County Assessors Office - Land Records Division

Public records and map data published by Ada County Assessors Office - Land Records Division in the United States: Trustee Zones, West Ada School District Boundaries, All West Ada District Schools.

- **Category:** government
- **Website:** https://services6.arcgis.com/gcOKRHSENxBrmPoN/arcgis/rest/services
- **API:** https://services6.arcgis.com/gcOKRHSENxBrmPoN/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Ada County Assessors Office - Land Re…

`government.usgis_ada_county_ass_services.list` · `GET /services` · passed 3/3 live tests, ~238 ms

List the map data services published by Ada County Assessors Office - Land Records Division

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_ada_county_ass_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Trustee Zones (Ada County Assessors Office - Land Records Division)

`government.usgis_ada_county_ass_top1.get` · `GET /services/Trustee_Zones/FeatureServer/0/query` · passed 3/3 live tests, ~239 ms

A Map of Trustee Zones for the West Ada School District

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
  "action": "government.usgis_ada_county_ass_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### West Ada School District Boundaries (Ada County Assessors Office - Land Recor…

`government.usgis_ada_county_ass_top2.get` · `GET /services/WASD_Boundaries/FeatureServer/6/query` · passed 3/3 live tests, ~85 ms

West Ada School District Boundaries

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
  "action": "government.usgis_ada_county_ass_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### All West Ada District Schools (Ada County Assessors Office - Land Records Div…

`government.usgis_ada_county_ass_top3.get` · `GET /services/All_West_Ada_District_Schools/FeatureServer/11/query` · passed 3/3 live tests, ~113 ms

Locations of schools in the West Ada School District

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
  "action": "government.usgis_ada_county_ass_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Ada County Assessors Office - Land …

`government.usgis_ada_county_ass_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~38 ms

Get rows from any data layer published by Ada County Assessors Office - Land Records Division

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Trustee_Zones"` |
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
  "action": "government.usgis_ada_county_ass_rows.get",
  "inputs": {
    "service": "Trustee_Zones",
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

