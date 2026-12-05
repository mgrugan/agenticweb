# Lafourche Parish Government

Public records and map data published by Lafourche Parish Government in the United States: ForceDraiangeAreas, Outfall Canals, LafourcheParishBoundaries.

- **Category:** government
- **Website:** https://services1.arcgis.com/hg2WR9ukwQebQrXp/arcgis/rest/services
- **API:** https://services1.arcgis.com/hg2WR9ukwQebQrXp/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Lafourche Parish Government

`government.usgis_lafourche_pari_services.list` · `GET /services` · passed 3/3 live tests, ~159 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_lafourche_pari_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### ForceDraiangeAreas (Lafourche Parish Government)

`government.usgis_lafourche_pari_top1.get` · `GET /services/ForceDraiangeAreas/FeatureServer/0/query` · passed 3/3 live tests, ~90 ms

Information concerning Lafourche Parish's Force Draiange Areas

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
  "action": "government.usgis_lafourche_pari_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Outfall Canals (Lafourche Parish Government)

`government.usgis_lafourche_pari_top2.get` · `GET /services/Channels/FeatureServer/1/query` · passed 3/3 live tests, ~76 ms

Location and information about Lafourche Parish's outfall canals.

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
  "action": "government.usgis_lafourche_pari_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### LafourcheParishBoundaries (Lafourche Parish Government)

`government.usgis_lafourche_pari_top3.get` · `GET /services/LafourcheParishBoundaries/FeatureServer/0/query` · passed 3/3 live tests, ~196 ms

Lafourche Parish Boundaries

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
  "action": "government.usgis_lafourche_pari_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Lafourche Parish Government

`government.usgis_lafourche_pari_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~87 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"ForceDraiangeAreas"` |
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
  "action": "government.usgis_lafourche_pari_rows.get",
  "inputs": {
    "service": "ForceDraiangeAreas",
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

