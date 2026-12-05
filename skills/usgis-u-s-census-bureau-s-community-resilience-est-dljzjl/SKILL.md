# U.S. Census Bureau's Community Resilience Estimates (CRE) 2022

Public records and map data published by U.S. Census Bureau's Community Resilience Estimates (CRE) 2022 in the United States: CENSUS ACS 2022, CENSUS 12, CRE Flat 2022.

- **Category:** government
- **Website:** https://services8.arcgis.com/DlJzJLOZpPXmMpWi/arcgis/rest/services
- **API:** https://services8.arcgis.com/DlJzJLOZpPXmMpWi/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by U.S. Census Bureau's Community Resili…

`government.usgis_u_s_census_bur_services.list` · `GET /services` · passed 3/3 live tests, ~197 ms

List the map data services published by U.S. Census Bureau's Community Resilience Estimates (CRE) 2022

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

### CRE Flat 2022 (U.S. Census Bureau's Community Resilience Estimates (CRE) 2022)

`government.usgis_u_s_census_bur_top3.get` · `GET /services/CRE_Flat_2022/FeatureServer/0/query` · passed 3/3 live tests, ~97 ms

The Community Resilience Estimates provides an easily understood metric for how at-risk every neighborhood in the United States is to the impacts of disasters. Contains estimates for the nation, states, counties, and tracts.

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

## Site map

Crawled 0 page(s) on https://services8.arcgis.com.

## Not used

- `/services/CENSUS_ACS_2022/FeatureServer/0/query`: failed live test: site returned an error
- `/services/CENSUS_12/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

