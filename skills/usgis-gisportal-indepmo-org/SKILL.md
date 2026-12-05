# gisportal.indepmo.org

Public records and map data published by gisportal.indepmo.org in the United States: Municipal Boundaries/City Limits (Public-Official), Transit, Waterways & Flood Zones (Portal-Internal-View Only).

- **Category:** government
- **Website:** https://gisportal.indepmo.org/giscoi/rest/services
- **API:** https://gisportal.indepmo.org/giscoi/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gisportal.indepmo.org

`government.usgis_gisportal_inde_services.list` · `GET /services` · passed 3/3 live tests, ~47 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gisportal_inde_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Municipal Boundaries/City Limits (Public-Official) (gisportal.indepmo.org)

`government.usgis_gisportal_inde_top1.get` · `GET /services/Cadastral/Municipal_Boundaries/FeatureServer/0/query` · passed 3/3 live tests, ~1696 ms

Municipal Boundaries/City Limits for the City of Independence Missouri. For Public Consumption.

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
  "action": "government.usgis_gisportal_inde_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Transit (gisportal.indepmo.org)

`government.usgis_gisportal_inde_top2.get` · `GET /services/Transit/Transit/FeatureServer/0/query` · passed 3/3 live tests, ~81 ms

Streets, bridges, intersections & sidewalks and other similar transit related features for within the City of Independence and environs. Intended for view only by City of Independence Missouri Internal Staff and public consumption.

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
  "action": "government.usgis_gisportal_inde_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Waterways & Flood Zones (Portal-Internal-View Only) (gisportal.indepmo.org)

`government.usgis_gisportal_inde_top3.get` · `GET /services/Water/Waterways___Flood_Zones/FeatureServer/1/query` · passed 3/3 live tests, ~82 ms

Waterways & Flood zones for the City of Independence Missouri. For internal staff view purposes only (such as Front Counter Map). Not for public consumption.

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
  "action": "government.usgis_gisportal_inde_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gisportal.indepmo.org.

