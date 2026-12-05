# City of Bellingham Planning and Community Development (PCD)

Public records and map data published by City of Bellingham Planning and Community Development (PCD) in the United States: COB Census2020 Data gdb, UrbanVillageDashboard gdb, Bellingham Ped Bike Map WFL1.

- **Category:** government
- **Website:** https://services1.arcgis.com/mg5xPlZs10O6tWPP/arcgis/rest/services
- **API:** https://services1.arcgis.com/mg5xPlZs10O6tWPP/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Bellingham Planning and Commu…

`government.usgis_city_of_bellin_services.list` · `GET /services` · passed 3/3 live tests, ~235 ms

List the map data services published by City of Bellingham Planning and Community Development (PCD)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_bellin_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Bellingham Ped Bike Map WFL1 (City of Bellingham Planning and Community Devel…

`government.usgis_city_of_bellin_top3.get` · `GET /services/Bellingham_Ped_Bike_Map_WFL1/FeatureServer/1/query` · passed 3/3 live tests, ~84 ms

ped bike map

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
  "action": "government.usgis_city_of_bellin_top3.get",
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

- `/services/COB_Census2020_Data_gdb/FeatureServer/0/query`: failed live test: site returned an error
- `/services/UrbanVillageDashboard_gdb/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

