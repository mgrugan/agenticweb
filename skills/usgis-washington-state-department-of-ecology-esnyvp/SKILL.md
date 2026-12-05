# Washington State Department of Ecology

Public records and map data published by Washington State Department of Ecology in the United States: Seismic Category, JollyMnt Active Fire Layers view, COVID totals current.

- **Category:** government
- **Website:** https://services.arcgis.com/eSnyVpqwqWBADfzp/arcgis/rest/services
- **API:** https://services.arcgis.com/eSnyVpqwqWBADfzp/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Washington State Department of Ecology

`government.usgis_washington_sta_services.list` · `GET /services` · passed 3/3 live tests, ~526 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_washington_sta_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Seismic Category (Washington State Department of Ecology)

`government.usgis_washington_sta_top1.get` · `GET /services/Seismic_Category/FeatureServer/0/query` · passed 3/3 live tests, ~128 ms

seismic category layer, a critical areas layer used for the building permit process.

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
  "action": "government.usgis_washington_sta_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### JollyMnt Active Fire Layers view (Washington State Department of Ecology)

`government.usgis_washington_sta_top2.get` · `GET /services/Active_Fire_Layers_view/FeatureServer/0/query` · passed 3/3 live tests, ~225 ms

Fire layers actively edited during a fire event for planning and public consumption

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
  "action": "government.usgis_washington_sta_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### COVID totals current (Washington State Department of Ecology)

`government.usgis_washington_sta_top3.get` · `GET /services/COVID_Totals_Manual_View/FeatureServer/0/query` · passed 3/3 live tests, ~229 ms

Filtered view of the table populated by the COVID Totals survey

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
  "action": "government.usgis_washington_sta_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Washington State Department of Ecology

`government.usgis_washington_sta_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~141 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Seismic_Category"` |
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
  "action": "government.usgis_washington_sta_rows.get",
  "inputs": {
    "service": "Seismic_Category",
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

