# City of Tigard Public Works Department

Public records and map data published by City of Tigard Public Works Department in the United States: Future Parks, Existing Parks, Rural Reserve Label.

- **Category:** government
- **Website:** https://services1.arcgis.com/d9Fl2w84c4Vbf9kI/arcgis/rest/services
- **API:** https://services1.arcgis.com/d9Fl2w84c4Vbf9kI/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Tigard Public Works Department

`government.usgis_city_of_tigard_services.list` · `GET /services` · passed 3/3 live tests, ~114 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_tigard_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Future Parks (City of Tigard Public Works Department)

`government.usgis_city_of_tigard_top1.get` · `GET /services/Future_Parks/FeatureServer/0/query` · passed 3/3 live tests, ~148 ms

Inventory of future parks and greenspaces with the City of Tigard.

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
  "action": "government.usgis_city_of_tigard_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Existing Parks (City of Tigard Public Works Department)

`government.usgis_city_of_tigard_top2.get` · `GET /services/Existing_Parks/FeatureServer/0/query` · passed 3/3 live tests, ~102 ms

Inventory of parks with the City of Tigard.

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
  "action": "government.usgis_city_of_tigard_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Rural Reserve Label (City of Tigard Public Works Department)

`government.usgis_city_of_tigard_top3.get` · `GET /services/Rural_Reserve_Label/FeatureServer/0/query` · passed 3/3 live tests, ~233 ms

Layer used to label the rural reserve in Tigard Oregon.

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
  "action": "government.usgis_city_of_tigard_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Tigard Public Works Department

`government.usgis_city_of_tigard_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~79 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Future_Parks"` |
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
  "action": "government.usgis_city_of_tigard_rows.get",
  "inputs": {
    "service": "Future_Parks",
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

