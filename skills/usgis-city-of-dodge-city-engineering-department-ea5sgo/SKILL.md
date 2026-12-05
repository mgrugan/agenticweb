# City of Dodge City Engineering Department

Public records and map data published by City of Dodge City Engineering Department in the United States: Historic, EcoDevo, Dodge City Water Distribution System.

- **Category:** government
- **Website:** https://services3.arcgis.com/Ea5sGov7N8Ppv5tn/arcgis/rest/services
- **API:** https://services3.arcgis.com/Ea5sGov7N8Ppv5tn/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Dodge City Engineering Depart…

`government.usgis_city_of_dodge_services.list` · `GET /services` · passed 3/3 live tests, ~141 ms

List the map data services published by City of Dodge City Engineering Department

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_dodge_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Historic (City of Dodge City Engineering Department)

`government.usgis_city_of_dodge_top1.get` · `GET /services/Historic/FeatureServer/1/query` · passed 3/3 live tests, ~78 ms

Historic landmarks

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
  "action": "government.usgis_city_of_dodge_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### EcoDevo (City of Dodge City Engineering Department)

`government.usgis_city_of_dodge_top2.get` · `GET /services/EcoDevo/FeatureServer/19/query` · passed 3/3 live tests, ~102 ms

EcoDevo files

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
  "action": "government.usgis_city_of_dodge_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Dodge City Water Distribution System (City of Dodge City Engineering Department)

`government.usgis_city_of_dodge_top3.get` · `GET /services/Dodge_City_Water_Distribution_System/FeatureServer/8/query` · passed 3/3 live tests, ~74 ms

Dodge City Water Distribution System, published by City of Dodge City Engineering Department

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
  "action": "government.usgis_city_of_dodge_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Dodge City Engineering Depa…

`government.usgis_city_of_dodge_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~22 ms

Get rows from any data layer published by City of Dodge City Engineering Department

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Historic"` |
| `layer` | yes | integer | `1` |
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
  "action": "government.usgis_city_of_dodge_rows.get",
  "inputs": {
    "service": "Historic",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

