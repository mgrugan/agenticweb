# Town of Concord GIS

Public records and map data published by Town of Concord GIS in the United States: StructuresLandmarks, AssessorTaxMap, Parking and Commuting (Transportation).

- **Category:** government
- **Website:** https://services6.arcgis.com/KGSRC6TkZVp4aCuQ/arcgis/rest/services
- **API:** https://services6.arcgis.com/KGSRC6TkZVp4aCuQ/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Town of Concord GIS

`government.usgis_town_of_concor_services.list` · `GET /services` · passed 3/3 live tests, ~152 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_town_of_concor_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### StructuresLandmarks (Town of Concord GIS)

`government.usgis_town_of_concor_top1.get` · `GET /services/StructuresLandmarks/FeatureServer/0/query` · passed 3/3 live tests, ~126 ms

Buildings, Landmarks and other structures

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
  "action": "government.usgis_town_of_concor_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### AssessorTaxMap (Town of Concord GIS)

`government.usgis_town_of_concor_top2.get` · `GET /services/AssessorTaxMap/FeatureServer/0/query` · passed 3/3 live tests, ~195 ms

Assessor Tax Map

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
  "action": "government.usgis_town_of_concor_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Parking and Commuting (Transportation) (Town of Concord GIS)

`government.usgis_town_of_concor_top3.get` · `GET /services/Transportation/FeatureServer/0/query` · passed 3/3 live tests, ~114 ms

Transportation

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
  "action": "government.usgis_town_of_concor_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Town of Concord GIS

`government.usgis_town_of_concor_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~652 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"StructuresLandmarks"` |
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
  "action": "government.usgis_town_of_concor_rows.get",
  "inputs": {
    "service": "StructuresLandmarks",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services6.arcgis.com.

