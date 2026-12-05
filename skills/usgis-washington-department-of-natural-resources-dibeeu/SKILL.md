# Washington Department of Natural Resources

Public records and map data published by Washington Department of Natural Resources in the United States: Fanno Basin Map WFL1, West Lents Webmap 1 WFL1, Kelp presence Department of Ecology.

- **Category:** government
- **Website:** https://services2.arcgis.com/dibeEUJ32UW1Lx9y/arcgis/rest/services
- **API:** https://services2.arcgis.com/dibeEUJ32UW1Lx9y/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Washington Department of Natural Reso…

`government.usgis_washington_dep_services.list` · `GET /services` · passed 3/3 live tests, ~812 ms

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

### Fanno Basin Map WFL1 (Washington Department of Natural Resources)

`government.usgis_washington_dep_top1.get` · `GET /services/Fanno_Basin_Map_WFL1/FeatureServer/48/query` · passed 3/3 live tests, ~147 ms

Fanno Basin Map WFL1, published by Washington Department of Natural Resources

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

### West Lents Webmap 1 WFL1 (Washington Department of Natural Resources)

`government.usgis_washington_dep_top2.get` · `GET /services/West_Lents_Webmap_1_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~128 ms

West Lents Webmap 1 WFL1, published by Washington Department of Natural Resources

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

### Kelp presence Department of Ecology (Washington Department of Natural Resources)

`government.usgis_washington_dep_top3.get` · `GET /services/Kelp_presence__Department_of_Ecology_/FeatureServer/3/query` · passed 3/3 live tests, ~129 ms

The Washington State ShoreZone Inventory can be used to better understand and manage Washington's coastal ecosystems. The inventory is useful for identifying the location of sensitive resources, for characterizing the distribution of habitats, and for identifying rare features. For example, maps of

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

`government.usgis_washington_dep_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~35 ms

Get rows from any data layer published by Washington Department of Natural Resources

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Fanno_Basin_Map_WFL1"` |
| `layer` | yes | integer | `48` |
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
    "service": "Fanno_Basin_Map_WFL1",
    "layer": 48,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

