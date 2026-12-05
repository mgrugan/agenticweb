# City of Gallup GIS Department

Public records and map data published by City of Gallup GIS Department in the United States: The City of Gallup - Zoning, New Mexico Counties View, The City of Gallup - Roads and Addresses.

- **Category:** government
- **Website:** https://services7.arcgis.com/hdYa3Y1uJyFc7VUo/arcgis/rest/services
- **API:** https://services7.arcgis.com/hdYa3Y1uJyFc7VUo/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Gallup GIS Department

`government.usgis_city_of_gallup_services.list` · `GET /services` · passed 3/3 live tests, ~165 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_gallup_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### The City of Gallup - Zoning (City of Gallup GIS Department)

`government.usgis_city_of_gallup_top1.get` · `GET /services/The_City_of_Gallup_Zoning/FeatureServer/0/query` · passed 3/3 live tests, ~128 ms

Gallup is a city in northwest New Mexico, USA near the Four Corners region. Gallup is situated approximately midway between Albuquerque, NM and Flagstaff, AZ and is bisected by historic U.S. Highway 66. According to the 2010 U.S. Census, the populati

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
  "action": "government.usgis_city_of_gallup_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### New Mexico Counties View (City of Gallup GIS Department)

`government.usgis_city_of_gallup_top2.get` · `GET /services/New_Mexico_Counties/FeatureServer/0/query` · passed 3/3 live tests, ~131 ms

NM counties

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
  "action": "government.usgis_city_of_gallup_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### The City of Gallup - Roads and Addresses (City of Gallup GIS Department)

`government.usgis_city_of_gallup_top3.get` · `GET /services/The_City_of_Gallup_Roads_and_Addresses/FeatureServer/0/query` · passed 3/3 live tests, ~110 ms

This is a map containing the City of Gallup Official Roads and Addresses.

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
  "action": "government.usgis_city_of_gallup_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Gallup GIS Department

`government.usgis_city_of_gallup_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~34 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"The_City_of_Gallup_Zoning"` |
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
  "action": "government.usgis_city_of_gallup_rows.get",
  "inputs": {
    "service": "The_City_of_Gallup_Zoning",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services7.arcgis.com.

