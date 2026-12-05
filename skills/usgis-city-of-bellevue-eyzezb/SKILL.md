# City of Bellevue

Public records and map data published by City of Bellevue in the United States: ARCH Projects, Utilities Water System, Police Sectors.

- **Category:** government
- **Website:** https://services1.arcgis.com/EYzEZbDhXZjURPbP/arcgis/rest/services
- **API:** https://services1.arcgis.com/EYzEZbDhXZjURPbP/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Bellevue

`government.usgis_city_of_bellev_services.list` · `GET /services` · passed 3/3 live tests, ~331 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_bellev_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Utilities Water System (City of Bellevue)

`government.usgis_city_of_bellev_top2.get` · `GET /services/Utilities_Water_System/FeatureServer/0/query` · passed 3/3 live tests, ~35 ms

Water infrastructure locations within the Bellevue service area.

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
  "action": "government.usgis_city_of_bellev_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Police Sectors (City of Bellevue)

`government.usgis_city_of_bellev_top3.get` · `GET /services/Police_Sectors/FeatureServer/0/query` · passed 3/3 live tests, ~38 ms

City of Bellevue Police Department sectors.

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
  "action": "government.usgis_city_of_bellev_top3.get",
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

- `/services/ALL_ARCH_PROJECTS_CLC/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

