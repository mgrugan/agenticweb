# Redevelopment Authority of the County of Bucks

Public records and map data published by Redevelopment Authority of the County of Bucks in the United States: Bristol Township GIS Data, Bucks County Proposed Developments, Bucks County Municipal Boundary.

- **Category:** government
- **Website:** https://services3.arcgis.com/SP47Tddf7RK32lBU/arcgis/rest/services
- **API:** https://services3.arcgis.com/SP47Tddf7RK32lBU/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Redevelopment Authority of the County…

`government.usgis_redevelopment_services.list` · `GET /services` · passed 3/3 live tests, ~397 ms

List the map data services published by Redevelopment Authority of the County of Bucks

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_redevelopment_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Bucks County Proposed Developments (Redevelopment Authority of the County of …

`government.usgis_redevelopment_top2.get` · `GET /services/ProposedDevelopment/FeatureServer/1/query` · passed 3/3 live tests, ~95 ms

Bucks County Proposed Developments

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
  "action": "government.usgis_redevelopment_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Bucks County Municipal Boundary (Redevelopment Authority of the County of Bucks)

`government.usgis_redevelopment_top3.get` · `GET /services/Bucks_County_Municipal_Boundary/FeatureServer/0/query` · passed 3/3 live tests, ~106 ms

Bucks County Municipal Boundary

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
  "action": "government.usgis_redevelopment_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

## Not used

- `/services/Bristol_Township_GIS_Data/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

