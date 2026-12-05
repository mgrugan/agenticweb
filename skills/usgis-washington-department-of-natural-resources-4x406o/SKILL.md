# Washington Department of Natural Resources

Public records and map data published by Washington Department of Natural Resources in the United States: rockhounding, tsu evacuation routes, fossil rocks.

- **Category:** government
- **Website:** https://services.arcgis.com/4x406oNViizbGo13/arcgis/rest/services
- **API:** https://services.arcgis.com/4x406oNViizbGo13/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Washington Department of Natural Reso…

`government.usgis_washington_dep_services.list` · `GET /services` · passed 3/3 live tests, ~1096 ms

List the map data services published by Washington Department of Natural Resources

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_washington_dep_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Rockhounding (Washington Department of Natural Resources)

`government.usgis_washington_dep_top1.get` · `GET /services/rockhounding/FeatureServer/1/query` · passed 3/3 live tests, ~142 ms

Washington State rockhounding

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
  "action": "government.usgis_washington_dep_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Tsu evacuation routes (Washington Department of Natural Resources)

`government.usgis_washington_dep_top2.get` · `GET /services/tsu_evacuation_routes/FeatureServer/0/query` · passed 3/3 live tests, ~129 ms

The mission of the Washington Geological Survey (WGS) is to collect, develop, use, distribute, and preserve geologic information to promote the safety, health, and welfare of the citizens, protect the environment, and support the economy of Washington. In order to do this, WGS works with the Nationa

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
  "action": "government.usgis_washington_dep_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Fossil rocks (Washington Department of Natural Resources)

`government.usgis_washington_dep_top3.get` · `GET /services/fossil_rocks/FeatureServer/0/query` · passed 3/3 live tests, ~127 ms

Sedimentary rocks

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
  "action": "government.usgis_washington_dep_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Washington Department of Natural Re…

`government.usgis_washington_dep_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~86 ms

Get rows from any data layer published by Washington Department of Natural Resources

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"rockhounding"` |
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
  "action": "government.usgis_washington_dep_rows.get",
  "inputs": {
    "service": "rockhounding",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

