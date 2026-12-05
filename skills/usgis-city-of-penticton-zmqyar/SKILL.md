# City of Penticton

Public records and map data published by City of Penticton in the United States: Evacuation Route - View, Streetlight.

- **Category:** government
- **Website:** https://services1.arcgis.com/ZMQyarkhNAnn8lip/arcgis/rest/services
- **API:** https://services1.arcgis.com/ZMQyarkhNAnn8lip/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Penticton

`government.usgis_city_of_pentic_services.list` · `GET /services` · passed 3/3 live tests, ~121 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_pentic_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Evacuation Route - View (City of Penticton)

`government.usgis_city_of_pentic_top1.get` · `GET /services/Evacuation_Route_view/FeatureServer/1050/query` · passed 3/3 live tests, ~207 ms

Evacuation Route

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
  "action": "government.usgis_city_of_pentic_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Streetlight (City of Penticton)

`government.usgis_city_of_pentic_top2.get` · `GET /services/Electric_PRD/FeatureServer/0/query` · passed 3/3 live tests, ~117 ms

Streetlight location data.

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
  "action": "government.usgis_city_of_pentic_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Penticton

`government.usgis_city_of_pentic_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~689 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Evacuation_Route_view"` |
| `layer` | yes | integer | `1050` |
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
  "action": "government.usgis_city_of_pentic_rows.get",
  "inputs": {
    "service": "Evacuation_Route_view",
    "layer": 1050,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

