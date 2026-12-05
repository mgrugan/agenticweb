# City of Fremont - GIS Division

Public records and map data published by City of Fremont - GIS Division in the United States: AC Transit Bus Routes, AC Transit Bus Stops, Council Districts.

- **Category:** government
- **Website:** https://services2.arcgis.com/AVso4yDITKsybTJg/arcgis/rest/services
- **API:** https://services2.arcgis.com/AVso4yDITKsybTJg/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Fremont - GIS Division

`government.usgis_city_of_fremon_services.list` · `GET /services` · passed 3/3 live tests, ~599 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_fremon_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Council Districts (City of Fremont - GIS Division)

`government.usgis_city_of_fremon_top3.get` · `GET /services/Council_Districts/FeatureServer/0/query` · passed 3/3 live tests, ~124 ms

This dataset illustrates the City Council District Boundaries. Use for election purposes only. Please see Council Districts 2022 for updated demographic details.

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
  "action": "government.usgis_city_of_fremon_top3.get",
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

- `/services/AC_Transit_Bus_Routes/FeatureServer/0/query`: failed live test: site returned an error
- `/services/AC_Transit_Bus_Stops/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

