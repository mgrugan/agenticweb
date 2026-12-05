# National Park Service

Public records and map data published by National Park Service in the United States: Fire Map San Diego, National Historic Places WFL1.

- **Category:** government
- **Website:** https://services.arcgis.com/wgcHnVlNZ7zk98J7/arcgis/rest/services
- **API:** https://services.arcgis.com/wgcHnVlNZ7zk98J7/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by National Park Service

`government.usgis_national_park_services.list` · `GET /services` · passed 3/3 live tests, ~205 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_national_park_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Fire Map San Diego (National Park Service)

`government.usgis_national_park_top1.get` · `GET /services/Fire_Map_San_Diego/FeatureServer/0/query` · passed 3/3 live tests, ~151 ms

San Diego Fire Map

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
  "action": "government.usgis_national_park_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### National Historic Places WFL1 (National Park Service)

`government.usgis_national_park_top2.get` · `GET /services/National_Historic_Places_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~126 ms

National Register of Historic Places (NPS)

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
  "action": "government.usgis_national_park_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by National Park Service

`government.usgis_national_park_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~88 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Fire_Map_San_Diego"` |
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
  "action": "government.usgis_national_park_rows.get",
  "inputs": {
    "service": "Fire_Map_San_Diego",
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

