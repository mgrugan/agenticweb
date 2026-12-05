# Columbia County GIS

Public records and map data published by Columbia County GIS in the United States: PlanningCompPlan, VotingPrecincts, SchoolDirectorDistricts.

- **Category:** government
- **Website:** https://services9.arcgis.com/zq1Ay6bxXC1T1CBk/arcgis/rest/services
- **API:** https://services9.arcgis.com/zq1Ay6bxXC1T1CBk/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Columbia County GIS

`government.usgis_columbia_count_services.list` · `GET /services` · passed 3/3 live tests, ~261 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_columbia_count_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### VotingPrecincts (Columbia County GIS)

`government.usgis_columbia_count_top2.get` · `GET /services/VotingPrecincts/FeatureServer/0/query` · passed 3/3 live tests, ~97 ms

Voting Precincts for Columbia County, WA as adopted by Resolution 2012-14.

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
  "action": "government.usgis_columbia_count_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### SchoolDirectorDistricts (Columbia County GIS)

`government.usgis_columbia_count_top3.get` · `GET /services/SchoolDirectorDistricts/FeatureServer/0/query` · passed 3/3 live tests, ~90 ms

The data provides school director district information within Columbia County boundary. Data layers are accessed by personnel for basic applications such as viewing, querying, and map output production. More advanced user applications may focus on planning, public works, or utilities purposes (incl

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
  "action": "government.usgis_columbia_count_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services9.arcgis.com.

## Not used

- `/services/PlanningCompPlan/FeatureServer/1/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

