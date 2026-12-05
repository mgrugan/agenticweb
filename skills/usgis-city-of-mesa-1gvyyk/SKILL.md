# City of Mesa

Public records and map data published by City of Mesa in the United States: DevelopmentSites ShortList, CityBoundary, TreeEquityCensusBlocks.

- **Category:** government
- **Website:** https://services2.arcgis.com/1gVyYKfYgW5Nxb1V/arcgis/rest/services
- **API:** https://services2.arcgis.com/1gVyYKfYgW5Nxb1V/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Mesa

`government.usgis_city_of_mesa_1_services.list` · `GET /services` · passed 3/3 live tests, ~2061 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_mesa_1_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### CityBoundary (City of Mesa)

`government.usgis_city_of_mesa_1_top2.get` · `GET /services/CityBoundary/FeatureServer/0/query` · passed 3/3 live tests, ~90 ms

This dataset contains the location of the existing boundary for the City of Mesa.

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
  "action": "government.usgis_city_of_mesa_1_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### TreeEquityCensusBlocks (City of Mesa)

`government.usgis_city_of_mesa_1_top3.get` · `GET /services/TreeEquityCensusBlocks/FeatureServer/1/query` · passed 3/3 live tests, ~94 ms

City of Mesa Tree Equity Analysis by Census Block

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
  "action": "government.usgis_city_of_mesa_1_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

## Not used

- `/services/DevelopmentSites_ShortList/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

