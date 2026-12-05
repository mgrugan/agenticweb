# City of Tupelo

Public records and map data published by City of Tupelo in the United States: City of Tupelo, MUNICIPALITIES, OpenData Address Points.

- **Category:** government
- **Website:** https://services1.arcgis.com/K2lG4DOeDaa3nZkf/arcgis/rest/services
- **API:** https://services1.arcgis.com/K2lG4DOeDaa3nZkf/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Tupelo

`government.usgis_city_of_tupelo_services.list` · `GET /services` · passed 3/3 live tests, ~117 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_tupelo_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### City of Tupelo (City of Tupelo)

`government.usgis_city_of_tupelo_top1.get` · `GET /services/City_of_Tupelo/FeatureServer/0/query` · passed 3/3 live tests, ~164 ms

Map of the City of Tupelo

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
  "action": "government.usgis_city_of_tupelo_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### OpenData Address Points (City of Tupelo)

`government.usgis_city_of_tupelo_top3.get` · `GET /services/OpenData_Address_Points/FeatureServer/0/query` · passed 3/3 live tests, ~259 ms

ADDRESS POINTS FOR TUPELO, MISSISSIPPI. INCLUDES TYPE OF STRUCTURE, LATITUDE & LONGITUDE, STREET NUMBER, STREET NAME, CITY, ZIP, AND OLD ADDRESS IF CHANGED. LAST UPDATED SEPTEMBER 5, 2017. DATA UPDATED ONCE A QUARTER.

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
  "action": "government.usgis_city_of_tupelo_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Tupelo

`government.usgis_city_of_tupelo_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~126 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"City_of_Tupelo"` |
| `layer` | yes | integer | `0` |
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
  "action": "government.usgis_city_of_tupelo_rows.get",
  "inputs": {
    "service": "City_of_Tupelo",
    "layer": 0,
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

- `/services/MUNICIPALITIES/FeatureServer/0/query`: failed live test: site returned an error

