# NYC Landmarks Preservation Commission

Public records and map data published by NYC Landmarks Preservation Commission in the United States: Individual Landmark Boundaries, Historic Buildings Database, Calendared Individual and Interior Landmarks.

- **Category:** government
- **Website:** https://services5.arcgis.com/Oos4pNA2538iVFA1/arcgis/rest/services
- **API:** https://services5.arcgis.com/Oos4pNA2538iVFA1/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by NYC Landmarks Preservation Commission

`government.usgis_nyc_landmarks_services.list` · `GET /services` · passed 3/3 live tests, ~270 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_nyc_landmarks_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Individual Landmark Boundaries (NYC Landmarks Preservation Commission)

`government.usgis_nyc_landmarks_top1.get` · `GET /services/Ind_Landmark_Lots_POLY/FeatureServer/0/query` · passed 3/3 live tests, ~95 ms

This dataset contains boundary information regarding all individual landmarks that have been calendared, heard, or designated in New York City by the Landmarks Preservation Commission.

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
  "action": "government.usgis_nyc_landmarks_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Historic Buildings Database (NYC Landmarks Preservation Commission)

`government.usgis_nyc_landmarks_top2.get` · `GET /services/LPC_HistoricBuildings_Service/FeatureServer/0/query` · passed 3/3 live tests, ~70 ms

Provides information on buildings and structures within historic districts and landmark sites in New York City designated by the Landmarks Preservation Commission.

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
  "action": "government.usgis_nyc_landmarks_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Calendared Individual and Interior Landmarks (NYC Landmarks Preservation Comm…

`government.usgis_nyc_landmarks_top3.get` · `GET /services/Cal_Ind_SinglePoints/FeatureServer/0/query` · passed 3/3 live tests, ~100 ms

Provides boundary information regarding all individual and interior landmarks that are under consideration for designation (i.e. calendared) in New York City by the Landmarks Preservation Commission.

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
  "action": "government.usgis_nyc_landmarks_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by NYC Landmarks Preservation Commission

`government.usgis_nyc_landmarks_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~76 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Ind_Landmark_Lots_POLY"` |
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
  "action": "government.usgis_nyc_landmarks_rows.get",
  "inputs": {
    "service": "Ind_Landmark_Lots_POLY",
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

