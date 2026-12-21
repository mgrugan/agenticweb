# University of Florida - Geoplan

Public records and map data published by University of Florida - Geoplan in the United States: Contour1ft, Star Circulator, Public Restroom Locations.

- **Category:** government
- **Website:** https://services.arcgis.com/2HXAtOKdBRSMj8is/arcgis/rest/services
- **API:** https://services.arcgis.com/2HXAtOKdBRSMj8is/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by University of Florida - Geoplan

`government.usgis_university_of_services.list` · `GET /services` · passed 3/3 live tests, ~407 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_university_of_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Contour1ft (University of Florida - Geoplan)

`government.usgis_university_of_top1.get` · `GET /services/Contour1ft/FeatureServer/0/query` · passed 3/3 live tests, ~108 ms

1 foot contours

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
  "action": "government.usgis_university_of_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Star Circulator (University of Florida - Geoplan)

`government.usgis_university_of_top2.get` · `GET /services/Star_Circulator/FeatureServer/0/query` · passed 3/3 live tests, ~58 ms

Star Circulator stops and route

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
  "action": "government.usgis_university_of_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Public Restroom Locations (University of Florida - Geoplan)

`government.usgis_university_of_top3.get` · `GET /services/Public_Restroom_Locations/FeatureServer/0/query` · passed 3/3 live tests, ~194 ms

Public Restroom Locations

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
  "action": "government.usgis_university_of_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by University of Florida - Geoplan

`government.usgis_university_of_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~6 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Contour1ft"` |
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
  "action": "government.usgis_university_of_rows.get",
  "inputs": {
    "service": "Contour1ft",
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

