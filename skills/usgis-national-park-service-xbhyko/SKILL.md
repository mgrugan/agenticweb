# National Park Service

Public records and map data published by National Park Service in the United States: George A Fuller Company Interwar Construction Sites 1918 1937 Map WFL1, Labor County Statistics1 WFL1, BridgeStoryMapv6 imagery WFL1.

- **Category:** government
- **Website:** https://services1.arcgis.com/XBhYkoXKJCRHbe7M/arcgis/rest/services
- **API:** https://services1.arcgis.com/XBhYkoXKJCRHbe7M/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by National Park Service

`government.usgis_national_park_services.list` · `GET /services` · passed 3/3 live tests, ~1693 ms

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

### George A Fuller Company Interwar Construction Sites 1918 1937 Map WFL1 (Natio…

`government.usgis_national_park_top1.get` · `GET /services/George_A__Fuller_Company_Interwar_Construction_Sites_1918_1937_Map_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~81 ms

George A Fuller Company Interwar Construction Sites 1918 1937 Map WFL1, published by National Park Service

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

### Labor County Statistics1 WFL1 (National Park Service)

`government.usgis_national_park_top2.get` · `GET /services/Labor___County_Statistics1_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~103 ms

Labor County Statistics1 WFL1, published by National Park Service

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

### BridgeStoryMapv6 imagery WFL1 (National Park Service)

`government.usgis_national_park_top3.get` · `GET /services/BridgeStoryMapv6_imagery_WFL1/FeatureServer/1/query` · passed 3/3 live tests, ~64 ms

Point locations of specific bridges with linked news coverage of heat-related impacts, incidents, or closures.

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
  "action": "government.usgis_national_park_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by National Park Service

`government.usgis_national_park_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~30 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"George_A__Fuller_Company_Interwar_Construction_Sites_1918_1937_Map_WFL1"` |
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
    "service": "George_A__Fuller_Company_Interwar_Construction_Sites_1918_1937_Map_WFL1",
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

