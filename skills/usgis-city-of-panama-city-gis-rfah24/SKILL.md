# City of Panama City GIS

Public records and map data published by City of Panama City GIS in the United States: Water view, Streets, Sanitary Sewer.

- **Category:** government
- **Website:** https://services3.arcgis.com/RfAh242jlP6Nb5vP/arcgis/rest/services
- **API:** https://services3.arcgis.com/RfAh242jlP6Nb5vP/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Panama City GIS

`government.usgis_city_of_panama_services.list` · `GET /services` · passed 3/3 live tests, ~111 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_panama_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Water view (City of Panama City GIS)

`government.usgis_city_of_panama_top1.get` · `GET /services/Water_view/FeatureServer/9/query` · passed 3/3 live tests, ~173 ms

Water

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
  "action": "government.usgis_city_of_panama_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Streets (City of Panama City GIS)

`government.usgis_city_of_panama_top2.get` · `GET /services/Streets/FeatureServer/1/query` · passed 3/3 live tests, ~119 ms

Streets, published by City of Panama City GIS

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
  "action": "government.usgis_city_of_panama_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Panama City GIS

`government.usgis_city_of_panama_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~20 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Water_view"` |
| `layer` | yes | integer | `9` |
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
  "action": "government.usgis_city_of_panama_rows.get",
  "inputs": {
    "service": "Water_view",
    "layer": 9,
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

- `/services/Sanitary_Sewer_2/FeatureServer/0/query`: failed live test: site returned an error

