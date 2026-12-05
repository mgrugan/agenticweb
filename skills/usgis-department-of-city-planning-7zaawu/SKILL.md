# Department of City Planning.

Public records and map data published by Department of City Planning. in the United States: NYC Parks and Greenspace, PR20 Turnout and Voting Method, nyed 20c.

- **Category:** government
- **Website:** https://services9.arcgis.com/7zAaWuPE9659NUsR/arcgis/rest/services
- **API:** https://services9.arcgis.com/7zAaWuPE9659NUsR/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Department of City Planning

`government.usgis_department_of_services.list` · `GET /services` · passed 3/3 live tests, ~944 ms

List the map data services published by Department of City Planning.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_department_of_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### PR20 Turnout and Voting Method (Department of City Planning.)

`government.usgis_department_of_top2.get` · `GET /services/PR20_Turnout_and_Voting_Method/FeatureServer/0/query` · passed 3/3 live tests, ~330 ms

PR20 Turnout and Voting Method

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
  "action": "government.usgis_department_of_top2.get",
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

- `/services/NYC_Parks_and_Greenspace/FeatureServer/0/query`: failed live test: site returned an error
- `/services/nyed_20c/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

