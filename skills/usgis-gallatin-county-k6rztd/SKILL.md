# Gallatin County

Public records and map data published by Gallatin County in the United States: Gallatin Base, Gallatin Sub Regions, Public Lands.

- **Category:** government
- **Website:** https://services5.arcgis.com/k6rZTDGNZ7Srk5IB/arcgis/rest/services
- **API:** https://services5.arcgis.com/k6rZTDGNZ7Srk5IB/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Gallatin County

`government.usgis_gallatin_count_services.list` · `GET /services` · passed 3/3 live tests, ~658 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gallatin_count_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Gallatin Base (Gallatin County)

`government.usgis_gallatin_count_top1.get` · `GET /services/Gallatin_Base/FeatureServer/0/query` · passed 3/3 live tests, ~687 ms

Gallatin County, MT, base layers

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
  "action": "government.usgis_gallatin_count_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Gallatin Sub Regions (Gallatin County)

`government.usgis_gallatin_count_top2.get` · `GET /services/Gallatin_Sub_Regions_/FeatureServer/0/query` · passed 3/3 live tests, ~146 ms

Gallatin County, MT, Sub-Regions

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
  "action": "government.usgis_gallatin_count_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Public Lands (Gallatin County)

`government.usgis_gallatin_count_top3.get` · `GET /services/Public_Lands/FeatureServer/0/query` · passed 3/3 live tests, ~123 ms

Gallatin County, MT, Public Lands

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
  "action": "government.usgis_gallatin_count_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Gallatin County

`government.usgis_gallatin_count_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~38 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Gallatin_Base"` |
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
  "action": "government.usgis_gallatin_count_rows.get",
  "inputs": {
    "service": "Gallatin_Base",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

