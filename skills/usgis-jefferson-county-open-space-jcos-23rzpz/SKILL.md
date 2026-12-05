# Jefferson County Open Space (JCOS)

Public records and map data published by Jefferson County Open Space (JCOS) in the United States: Colorado Counties Jeffco Parks Erase, ScenicViewPoints, Campgrounds.

- **Category:** government
- **Website:** https://services2.arcgis.com/23RzpZFMLfrk9IGV/arcgis/rest/services
- **API:** https://services2.arcgis.com/23RzpZFMLfrk9IGV/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Jefferson County Open Space (JCOS)

`government.usgis_jefferson_coun_services.list` · `GET /services` · passed 3/3 live tests, ~753 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_jefferson_coun_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Colorado Counties Jeffco Parks Erase (Jefferson County Open Space (JCOS))

`government.usgis_jefferson_coun_top1.get` · `GET /services/Colorado_Counties_Jeffco_Parks_Erase/FeatureServer/1/query` · passed 3/3 live tests, ~83 ms

This feature service is of the counties of Colorado with Jefferson County Open Space properties erased. It is strictly for cartographic purposes and should not be used for analysis.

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
  "action": "government.usgis_jefferson_coun_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### ScenicViewPoints (Jefferson County Open Space (JCOS))

`government.usgis_jefferson_coun_top2.get` · `GET /services/ScenicViewPoints/FeatureServer/0/query` · passed 3/3 live tests, ~72 ms

Jefferson County Open Space (JCOS) Scenic View Points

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
  "action": "government.usgis_jefferson_coun_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Campgrounds (Jefferson County Open Space (JCOS))

`government.usgis_jefferson_coun_top3.get` · `GET /services/Campgrounds/FeatureServer/0/query` · passed 3/3 live tests, ~74 ms

Jefferson County Open Space (JCOS) Campgrounds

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
  "action": "government.usgis_jefferson_coun_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Jefferson County Open Space (JCOS)

`government.usgis_jefferson_coun_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~58 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Colorado_Counties_Jeffco_Parks_Erase"` |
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
  "action": "government.usgis_jefferson_coun_rows.get",
  "inputs": {
    "service": "Colorado_Counties_Jeffco_Parks_Erase",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

