# Data comes from Washintgon State Department of Transportation (WSDOT)

Public records and map data published by Data comes from Washintgon State Department of Transportation (WSDOT) in the United States: Traffic Collisions, Equity Index 2020 Census revision Aug 2023.

- **Category:** government
- **Website:** https://services.arcgis.com/oNvpY90qsPDizwkN/arcgis/rest/services
- **API:** https://services.arcgis.com/oNvpY90qsPDizwkN/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Data comes from Washintgon State Depa…

`government.usgis_data_comes_fro_services.list` · `GET /services` · passed 3/3 live tests, ~384 ms

List the map data services published by Data comes from Washintgon State Department of Transportation (WSDOT)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_data_comes_fro_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Traffic Collisions (Data comes from Washintgon State Department of Transporta…

`government.usgis_data_comes_fro_top1.get` · `GET /services/wsdotTrafficCollisionsFS_NEW/FeatureServer/0/query` · passed 3/3 live tests, ~379 ms

Traffic Collisions updated monthly from WSDOT.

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
  "action": "government.usgis_data_comes_fro_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Equity Index 2020 Census revision Aug 2023 (Data comes from Washintgon State …

`government.usgis_data_comes_fro_top2.get` · `GET /services/Equity_Index_2020_Census_revision_Aug_2023/FeatureServer/0/query` · passed 3/3 live tests, ~176 ms

Hosted Layer representing the analysis done by Kobel Solutions to analyze several census demographic markers to create a composite weighted index score on a scale from 0-100. We have simplified the index score into 5 equal classifications (lowest, low, average, high, highest).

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
  "action": "government.usgis_data_comes_fro_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Data comes from Washintgon State De…

`government.usgis_data_comes_fro_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~108 ms

Get rows from any data layer published by Data comes from Washintgon State Department of Transportation (WSDOT)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"wsdotTrafficCollisionsFS_NEW"` |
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
  "action": "government.usgis_data_comes_fro_rows.get",
  "inputs": {
    "service": "wsdotTrafficCollisionsFS_NEW",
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

