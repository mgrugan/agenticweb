# City of Torrance

Public records and map data published by City of Torrance in the United States: Torrance City Boundary, Temp All Vacant Land Publisher, Torrance City Council Districts.

- **Category:** government
- **Website:** https://services1.arcgis.com/38fAqAZVRCrVtPUU/arcgis/rest/services
- **API:** https://services1.arcgis.com/38fAqAZVRCrVtPUU/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Torrance

`government.usgis_city_of_torran_services.list` · `GET /services` · passed 3/3 live tests, ~228 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_torran_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Temp All Vacant Land Publisher (City of Torrance)

`government.usgis_city_of_torran_top2.get` · `GET /services/Temp_All_Vacant_Land_Publisher/FeatureServer/0/query` · passed 3/3 live tests, ~176 ms

Property mapping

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
  "action": "government.usgis_city_of_torran_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Torrance City Council Districts (City of Torrance)

`government.usgis_city_of_torran_top3.get` · `GET /services/Council_Districts/FeatureServer/4/query` · passed 3/3 live tests, ~123 ms

Polygon boundaries for the six City of Torrance City Council districts with representative and contact information for civic reference.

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
  "action": "government.usgis_city_of_torran_top3.get",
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

- `/services/City_of_Torrance_Boundary/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

