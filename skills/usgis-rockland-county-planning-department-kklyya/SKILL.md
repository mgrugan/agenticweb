# Rockland County Planning Department

Public records and map data published by Rockland County Planning Department in the United States: Public Lands Ramapo, Rockland County Towns and Villages, Ramapo Villages.

- **Category:** government
- **Website:** https://services9.arcgis.com/KKlYYASk7qBAlR7I/arcgis/rest/services
- **API:** https://services9.arcgis.com/KKlYYASk7qBAlR7I/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Rockland County Planning Department

`government.usgis_rockland_count_services.list` · `GET /services` · passed 3/3 live tests, ~222 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_rockland_count_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Public Lands Ramapo (Rockland County Planning Department)

`government.usgis_rockland_count_top1.get` · `GET /services/Public_Lands/FeatureServer/0/query` · passed 3/3 live tests, ~81 ms

Public Lands Ramapo, published by Rockland County Planning Department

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
  "action": "government.usgis_rockland_count_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Rockland County Towns and Villages (Rockland County Planning Department)

`government.usgis_rockland_count_top2.get` · `GET /services/Rockland_County_Towns_and_Villages/FeatureServer/0/query` · passed 3/3 live tests, ~84 ms

Town and Village Boundaries extending into the Hudson River, the legal boundary. Updated November 2016.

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
  "action": "government.usgis_rockland_count_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Ramapo Villages (Rockland County Planning Department)

`government.usgis_rockland_count_top3.get` · `GET /services/Ramapo_Town_and_Villages/FeatureServer/0/query` · passed 3/3 live tests, ~65 ms

Town Boundaries extending into the Hudson River, the legal boundary. Updated November 2016.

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
  "action": "government.usgis_rockland_count_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Rockland County Planning Department

`government.usgis_rockland_count_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~20 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Public_Lands"` |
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
  "action": "government.usgis_rockland_count_rows.get",
  "inputs": {
    "service": "Public_Lands",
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

