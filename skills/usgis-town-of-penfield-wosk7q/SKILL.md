# Town of Penfield

Public records and map data published by Town of Penfield in the United States: Historic Landmarks, Easements Official, Roads with Owner.

- **Category:** government
- **Website:** https://services2.arcgis.com/WosK7QpOS4eVSn36/arcgis/rest/services
- **API:** https://services2.arcgis.com/WosK7QpOS4eVSn36/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Town of Penfield

`government.usgis_town_of_penfie_services.list` · `GET /services` · passed 3/3 live tests, ~271 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_town_of_penfie_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Historic Landmarks (Town of Penfield)

`government.usgis_town_of_penfie_top1.get` · `GET /services/HistoricLandmarks_Official/FeatureServer/0/query` · passed 3/3 live tests, ~157 ms

Historic Landmarks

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
  "action": "government.usgis_town_of_penfie_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Easements Official (Town of Penfield)

`government.usgis_town_of_penfie_top2.get` · `GET /services/Easements_Official/FeatureServer/0/query` · passed 3/3 live tests, ~151 ms

Easements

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
  "action": "government.usgis_town_of_penfie_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Roads with Owner (Town of Penfield)

`government.usgis_town_of_penfie_top3.get` · `GET /services/Roads_with_Owner/FeatureServer/0/query` · passed 3/3 live tests, ~130 ms

Roads with Owner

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
  "action": "government.usgis_town_of_penfie_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Town of Penfield

`government.usgis_town_of_penfie_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~60 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"HistoricLandmarks_Official"` |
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
  "action": "government.usgis_town_of_penfie_rows.get",
  "inputs": {
    "service": "HistoricLandmarks_Official",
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

