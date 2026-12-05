# Sangamon County GIS

Public records and map data published by Sangamon County GIS in the United States: Vaccination Locations PublicView, MyElectedRepresentatives, Bike Routes.

- **Category:** government
- **Website:** https://services.arcgis.com/XqG0RpqsNfIBGGb2/arcgis/rest/services
- **API:** https://services.arcgis.com/XqG0RpqsNfIBGGb2/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Sangamon County GIS

`government.usgis_sangamon_count_services.list` · `GET /services` · passed 3/3 live tests, ~460 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_sangamon_count_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Vaccination Locations PublicView (Sangamon County GIS)

`government.usgis_sangamon_count_top1.get` · `GET /services/Immunization_Locations_PublicView/FeatureServer/0/query` · passed 3/3 live tests, ~262 ms

Sites used for immunization of the public and this feature class is the public view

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
  "action": "government.usgis_sangamon_count_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### MyElectedRepresentatives (Sangamon County GIS)

`government.usgis_sangamon_count_top2.get` · `GET /services/MyElectedRepresentatives/FeatureServer/0/query` · passed 3/3 live tests, ~175 ms

Representatives elected or appointed to a Local, State, or Congressional office.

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
  "action": "government.usgis_sangamon_count_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Bike Routes (Sangamon County GIS)

`government.usgis_sangamon_count_top3.get` · `GET /services/Bike_Routes/FeatureServer/0/query` · passed 3/3 live tests, ~145 ms

Bike Routes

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
  "action": "government.usgis_sangamon_count_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Sangamon County GIS

`government.usgis_sangamon_count_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~119 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Immunization_Locations_PublicView"` |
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
  "action": "government.usgis_sangamon_count_rows.get",
  "inputs": {
    "service": "Immunization_Locations_PublicView",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

