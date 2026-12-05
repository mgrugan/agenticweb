# County of Lennox & Addington

Public records and map data published by County of Lennox & Addington in the United States: Garbage Recycling Pickup Areas, Search Roll, County Urban Areas Official Plan 2026.

- **Category:** government
- **Website:** https://services.arcgis.com/YmmKxwNVvLQW5zcm/arcgis/rest/services
- **API:** https://services.arcgis.com/YmmKxwNVvLQW5zcm/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by County of Lennox & Addington

`government.usgis_county_of_lenn_services.list` · `GET /services` · passed 3/3 live tests, ~932 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_county_of_lenn_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Garbage Recycling Pickup Areas (County of Lennox & Addington)

`government.usgis_county_of_lenn_top1.get` · `GET /services/GarbageRecRoutes/FeatureServer/0/query` · passed 3/3 live tests, ~164 ms

Garbage and Recycling pick-up days in Greater Napanee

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
  "action": "government.usgis_county_of_lenn_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Search Roll (County of Lennox & Addington)

`government.usgis_county_of_lenn_top2.get` · `GET /services/Search_Roll/FeatureServer/0/query` · passed 3/3 live tests, ~106 ms

Search for Roll Number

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
  "action": "government.usgis_county_of_lenn_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### County Urban Areas Official Plan 2026 (County of Lennox & Addington)

`government.usgis_county_of_lenn_top3.get` · `GET /services/urban_areas/FeatureServer/0/query` · passed 3/3 live tests, ~118 ms

Official Plan designated urban urbans within the county of Lennox & Addington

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
  "action": "government.usgis_county_of_lenn_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by County of Lennox & Addington

`government.usgis_county_of_lenn_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~73 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"GarbageRecRoutes"` |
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
  "action": "government.usgis_county_of_lenn_rows.get",
  "inputs": {
    "service": "GarbageRecRoutes",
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

