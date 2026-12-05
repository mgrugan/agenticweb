# City of Cumming Utilities

Public records and map data published by City of Cumming Utilities in the United States: City Limits, Storm Water Map WFL1, Water and Sewer PUBLIC VIEW.

- **Category:** government
- **Website:** https://services9.arcgis.com/F9m2yTRr21g2P6AX/arcgis/rest/services
- **API:** https://services9.arcgis.com/F9m2yTRr21g2P6AX/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Cumming Utilities

`government.usgis_city_of_cummin_services.list` · `GET /services` · passed 3/3 live tests, ~168 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_cummin_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Storm Water Map WFL1 (City of Cumming Utilities)

`government.usgis_city_of_cummin_top2.get` · `GET /services/Storm_Water_Map_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~127 ms

A map that shows City of Cumming storm water infrastructure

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
  "action": "government.usgis_city_of_cummin_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Water and Sewer PUBLIC VIEW (City of Cumming Utilities)

`government.usgis_city_of_cummin_top3.get` · `GET /services/Water_and_Sewer_PUBLIC_VIEW/FeatureServer/0/query` · passed 3/3 live tests, ~76 ms

A map of Cumming Utilities water and sewer infrastructure for public view.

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
  "action": "government.usgis_city_of_cummin_top3.get",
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

- `/services/City_Limits/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

