# Wisconsin Department of Public Instruction

Public records and map data published by Wisconsin Department of Public Instruction in the United States: Technical College Districts, Wisconsin, Cooperative Educational Service Agencies, Wisconsin, School Districts, Wisconsin.

- **Category:** government
- **Website:** https://services8.arcgis.com/o4NJgD3NfeHnWy06/arcgis/rest/services
- **API:** https://services8.arcgis.com/o4NJgD3NfeHnWy06/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Wisconsin Department of Public Instru…

`government.usgis_wisconsin_depa_services.list` · `GET /services` · passed 3/3 live tests, ~171 ms

List the map data services published by Wisconsin Department of Public Instruction

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_wisconsin_depa_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Technical College Districts, Wisconsin (Wisconsin Department of Public Instru…

`government.usgis_wisconsin_depa_top1.get` · `GET /services/WI_Technical_College_Regions_2019/FeatureServer/0/query` · passed 3/3 live tests, ~111 ms

This polygon layer contains the districts of the Wisconsin Technical College System as of 2024.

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
  "action": "government.usgis_wisconsin_depa_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Cooperative Educational Service Agencies, Wisconsin (Wisconsin Department of …

`government.usgis_wisconsin_depa_top2.get` · `GET /services/Wisconsin_Cooperative_Educational_Service_Agencies/FeatureServer/2/query` · passed 3/3 live tests, ~96 ms

Cooperative Educational Service Agencies (CESAs) for the State of Wisconsin - valid for the 2026-2027 school year.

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
  "action": "government.usgis_wisconsin_depa_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### School Districts, Wisconsin (Wisconsin Department of Public Instruction)

`government.usgis_wisconsin_depa_top3.get` · `GET /services/Wisconsin_School_Districts/FeatureServer/9/query` · passed 3/3 live tests, ~86 ms

This dataset includes boundaries for all school districts within the state of Wisconsin. Valid for the 2026-2027 school year.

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
  "action": "government.usgis_wisconsin_depa_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Wisconsin Department of Public Inst…

`government.usgis_wisconsin_depa_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~40 ms

Get rows from any data layer published by Wisconsin Department of Public Instruction

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"WI_Technical_College_Regions_2019"` |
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
  "action": "government.usgis_wisconsin_depa_rows.get",
  "inputs": {
    "service": "WI_Technical_College_Regions_2019",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services8.arcgis.com.

