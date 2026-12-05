# City of Escondido

Public records and map data published by City of Escondido in the United States: Zoning/General Plan, EUHSD High School Boundaries, Fire Severity Zone COE.

- **Category:** government
- **Website:** https://services2.arcgis.com/eJcVbjTyyZIzZ5Ye/arcgis/rest/services
- **API:** https://services2.arcgis.com/eJcVbjTyyZIzZ5Ye/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Escondido

`government.usgis_city_of_escond_services.list` · `GET /services` · passed 3/3 live tests, ~646 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_escond_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Zoning/General Plan (City of Escondido)

`government.usgis_city_of_escond_top1.get` · `GET /services/LandUse/FeatureServer/0/query` · passed 3/3 live tests, ~67 ms

City of Escondido parcel-based land use data, including zoning and general plan classifications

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
  "action": "government.usgis_city_of_escond_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Fire Severity Zone COE (City of Escondido)

`government.usgis_city_of_escond_top3.get` · `GET /services/Fire_Severity_Zone_COE/FeatureServer/0/query` · passed 3/3 live tests, ~113 ms

Layers representing the city of Escondido and Rincon fire features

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
  "action": "government.usgis_city_of_escond_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Escondido

`government.usgis_city_of_escond_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~33 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"LandUse"` |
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
  "action": "government.usgis_city_of_escond_rows.get",
  "inputs": {
    "service": "LandUse",
    "layer": 0,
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

- `/services/EUHSD_High_School_Boundaries/FeatureServer/0/query`: failed live test: site returned an error

