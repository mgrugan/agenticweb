# City of Corpus Christi

Public records and map data published by City of Corpus Christi in the United States: Storm Manhole, Flood Hazard Area Effective.

- **Category:** government
- **Website:** https://services.arcgis.com/0J4ZNc4NaTguvRy0/arcgis/rest/services
- **API:** https://services.arcgis.com/0J4ZNc4NaTguvRy0/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Corpus Christi

`government.usgis_city_of_corpus_services.list` · `GET /services` · passed 3/3 live tests, ~187 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_corpus_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Storm Manhole (City of Corpus Christi)

`government.usgis_city_of_corpus_top1.get` · `GET /services/OpenData/FeatureServer/0/query` · passed 3/3 live tests, ~146 ms

Storm Manhole, published by City of Corpus Christi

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
  "action": "government.usgis_city_of_corpus_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Flood Hazard Area Effective (City of Corpus Christi)

`government.usgis_city_of_corpus_top2.get` · `GET /services/OpenDataAdd/FeatureServer/0/query` · passed 3/3 live tests, ~149 ms

Flood Hazard Area Effective, published by City of Corpus Christi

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
  "action": "government.usgis_city_of_corpus_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by City of Corpus Christi

`government.usgis_city_of_corpus_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~73 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"OpenData"` |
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
  "action": "government.usgis_city_of_corpus_rows.get",
  "inputs": {
    "service": "OpenData",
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

