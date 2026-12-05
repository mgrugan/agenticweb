# City of Spokane GIS

Public records and map data published by City of Spokane GIS in the United States: Neighborhood Clusters, Crime Incidents 2016, AGOL Lots PacificTime.

- **Category:** government
- **Website:** https://services1.arcgis.com/igNkUJZ7SGoMjDNi/arcgis/rest/services
- **API:** https://services1.arcgis.com/igNkUJZ7SGoMjDNi/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Spokane GIS

`government.usgis_city_of_spokan_services.list` · `GET /services` · passed 3/3 live tests, ~847 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_spokan_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### AGOL Lots PacificTime (City of Spokane GIS)

`government.usgis_city_of_spokan_top3.get` · `GET /services/AGOL_Lots_PacificTime/FeatureServer/16/query` · passed 3/3 live tests, ~153 ms

AGOL Lots PacificTime, published by City of Spokane GIS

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
  "action": "government.usgis_city_of_spokan_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

## Not used

- `/services/Neighborhood_Clusters/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Crime_Incidents__2016/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

