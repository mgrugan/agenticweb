# Oakland County GIS

Public records and map data published by Oakland County GIS in the United States: CDD Map, Easements, fire master v3.

- **Category:** government
- **Website:** https://services2.arcgis.com/RSm8IFpeYSInb9rO/arcgis/rest/services
- **API:** https://services2.arcgis.com/RSm8IFpeYSInb9rO/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Oakland County GIS

`government.usgis_oakland_county_services.list` · `GET /services` · passed 3/3 live tests, ~409 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_oakland_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### CDD Map (Oakland County GIS)

`government.usgis_oakland_county_top1.get` · `GET /services/CDD_Map/FeatureServer/0/query` · passed 3/3 live tests, ~119 ms

Layers powering main CDD map, updated Sep 2016.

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
  "action": "government.usgis_oakland_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Easements (Oakland County GIS)

`government.usgis_oakland_county_top2.get` · `GET /services/Easements/FeatureServer/0/query` · passed 3/3 live tests, ~347 ms

Easements in Madison Heights, MI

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
  "action": "government.usgis_oakland_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Fire master v3 (Oakland County GIS)

`government.usgis_oakland_county_top3.get` · `GET /services/fire_master_v3/FeatureServer/0/query` · passed 3/3 live tests, ~159 ms

Includes data for MHFD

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
  "action": "government.usgis_oakland_county_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Oakland County GIS

`government.usgis_oakland_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~85 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"CDD_Map"` |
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
  "action": "government.usgis_oakland_county_rows.get",
  "inputs": {
    "service": "CDD_Map",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

