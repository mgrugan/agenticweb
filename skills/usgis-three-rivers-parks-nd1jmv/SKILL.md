# Three Rivers Parks

Public records and map data published by Three Rivers Parks in the United States: Cities Sub Henn, Counties Metro, BigYearOfRivers Data.

- **Category:** government
- **Website:** https://services.arcgis.com/nD1JmvAORRtTorXS/arcgis/rest/services
- **API:** https://services.arcgis.com/nD1JmvAORRtTorXS/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Three Rivers Parks

`government.usgis_three_rivers_p_services.list` · `GET /services` · passed 3/3 live tests, ~294 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_three_rivers_p_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Cities Sub Henn (Three Rivers Parks)

`government.usgis_three_rivers_p_top1.get` · `GET /services/Cities_Sub_Henn/FeatureServer/10/query` · passed 3/3 live tests, ~117 ms

City boundary data was downloaded from MetroGIS on 4/27/2012.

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
  "action": "government.usgis_three_rivers_p_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Counties Metro (Three Rivers Parks)

`government.usgis_three_rivers_p_top2.get` · `GET /services/Counties_Metro/FeatureServer/0/query` · passed 3/3 live tests, ~122 ms

Metro area counties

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
  "action": "government.usgis_three_rivers_p_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### BigYearOfRivers Data (Three Rivers Parks)

`government.usgis_three_rivers_p_top3.get` · `GET /services/BigYearOfRivers_Data/FeatureServer/0/query` · passed 3/3 live tests, ~89 ms

BigYearOfRivers Data, published by Three Rivers Parks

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
  "action": "government.usgis_three_rivers_p_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Three Rivers Parks

`government.usgis_three_rivers_p_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~63 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Cities_Sub_Henn"` |
| `layer` | yes | integer | `10` |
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
  "action": "government.usgis_three_rivers_p_rows.get",
  "inputs": {
    "service": "Cities_Sub_Henn",
    "layer": 10,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

