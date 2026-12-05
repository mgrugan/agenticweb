# City of Burlington

Public records and map data published by City of Burlington in the United States: City Outline, Zoning Bylaw Amendment Interim Control 10 2019, EV Charging Stations.

- **Category:** government
- **Website:** https://services1.arcgis.com/xbWF6o8qyXoMFa8L/arcgis/rest/services
- **API:** https://services1.arcgis.com/xbWF6o8qyXoMFa8L/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Burlington

`government.usgis_city_of_burlin_services.list` · `GET /services` · passed 3/3 live tests, ~212 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_burlin_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### EV Charging Stations (City of Burlington)

`government.usgis_city_of_burlin_top3.get` · `GET /services/EV_CHARGING_STATIONS/FeatureServer/2/query` · passed 3/3 live tests, ~131 ms

Point feature representing locations of Electric Vehicle Charging Stations in downtown Burlington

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
  "action": "government.usgis_city_of_burlin_top3.get",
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

- `/services/CityOutline/FeatureServer/0/query`: failed live test: site returned an error
- `/services/ZoningBylawAmendment2019/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

