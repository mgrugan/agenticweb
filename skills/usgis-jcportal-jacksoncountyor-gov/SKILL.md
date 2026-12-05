# jcportal.jacksoncountyor.gov

Public records and map data published by jcportal.jacksoncountyor.gov in the United States: Fire Districts, Expansive Soils, School Districs.

- **Category:** government
- **Website:** https://jcportal.jacksoncountyor.gov/server/rest/services
- **API:** https://jcportal.jacksoncountyor.gov/server/rest
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by jcportal.jacksoncountyor.gov

`government.usgis_jcportal_jacks_services.list` · `GET /services` · passed 3/3 live tests, ~74 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_jcportal_jacks_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Fire Districts (jcportal.jacksoncountyor.gov)

`government.usgis_jcportal_jacks_top1.get` · `GET /services/AdministrativeBoundary/Fire_Districts/FeatureServer/0/query` · passed 3/3 live tests, ~101 ms

Fire Districts of Jackson County Oregon.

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
  "action": "government.usgis_jcportal_jacks_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Expansive Soils (jcportal.jacksoncountyor.gov)

`government.usgis_jcportal_jacks_top2.get` · `GET /services/Environmental/Soils/MapServer/0/query` · passed 3/3 live tests, ~820 ms

Jackson County Oregon moderate and severe expansive soils.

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
  "action": "government.usgis_jcportal_jacks_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### School Districs (jcportal.jacksoncountyor.gov)

`government.usgis_jcportal_jacks_top3.get` · `GET /services/AdministrativeBoundary/School_Districts/FeatureServer/4/query` · passed 3/3 live tests, ~771 ms

School Districts of Jackson County Oregon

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
  "action": "government.usgis_jcportal_jacks_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://jcportal.jacksoncountyor.gov.

