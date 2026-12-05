# Monore County GIS

Public records and map data published by Monore County GIS in the United States: FloodZone01, City01, The Cherokee Ultra WFL1.

- **Category:** government
- **Website:** https://services9.arcgis.com/ce7KWJtkyRqyMe6X/arcgis/rest/services
- **API:** https://services9.arcgis.com/ce7KWJtkyRqyMe6X/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Monore County GIS

`government.usgis_monore_county_services.list` · `GET /services` · passed 3/3 live tests, ~162 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_monore_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### FloodZone01 (Monore County GIS)

`government.usgis_monore_county_top1.get` · `GET /services/FloodZone01/FeatureServer/0/query` · passed 3/3 live tests, ~90 ms

Monroe County TN FEMA Flood Zone Areas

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
  "action": "government.usgis_monore_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### City01 (Monore County GIS)

`government.usgis_monore_county_top2.get` · `GET /services/City01/FeatureServer/0/query` · passed 3/3 live tests, ~78 ms

City Boundaries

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
  "action": "government.usgis_monore_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### The Cherokee Ultra WFL1 (Monore County GIS)

`government.usgis_monore_county_top3.get` · `GET /services/The_Cherokee_Ultra_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~73 ms

The Cherokee Ultra is a 70k and a 130k run through the mountains of East Tennessee. These runs are located in Monroe and Polk Counties.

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
  "action": "government.usgis_monore_county_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Monore County GIS

`government.usgis_monore_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~34 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"FloodZone01"` |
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
  "action": "government.usgis_monore_county_rows.get",
  "inputs": {
    "service": "FloodZone01",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services9.arcgis.com.

