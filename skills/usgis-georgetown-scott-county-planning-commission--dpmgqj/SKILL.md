# Georgetown-Scott County Planning Commission GIS

Public records and map data published by Georgetown-Scott County Planning Commission GIS in the United States: ScottCntyBndry, CommunityFacility, CulturalHistoricPlaces.

- **Category:** government
- **Website:** https://services1.arcgis.com/dpmGqj7FxlwlvK0y/arcgis/rest/services
- **API:** https://services1.arcgis.com/dpmGqj7FxlwlvK0y/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Georgetown-Scott County Planning Comm…

`government.usgis_georgetown_sco_services.list` · `GET /services` · passed 3/3 live tests, ~124 ms

List the map data services published by Georgetown-Scott County Planning Commission GIS

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_georgetown_sco_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### ScottCntyBndry (Georgetown-Scott County Planning Commission GIS)

`government.usgis_georgetown_sco_top1.get` · `GET /services/ScottCntyBndry/FeatureServer/0/query` · passed 3/3 live tests, ~146 ms

Scott County Boundary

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
  "action": "government.usgis_georgetown_sco_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CommunityFacility (Georgetown-Scott County Planning Commission GIS)

`government.usgis_georgetown_sco_top2.get` · `GET /services/CommunityFacility/FeatureServer/0/query` · passed 3/3 live tests, ~122 ms

Community Facilities is Scott County, Kentucky for use in creating the 2022 Georgetown-Scott County Comprehensive Plan.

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
  "action": "government.usgis_georgetown_sco_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CulturalHistoricPlaces (Georgetown-Scott County Planning Commission GIS)

`government.usgis_georgetown_sco_top3.get` · `GET /services/CulturalHistoricPlaces/FeatureServer/0/query` · passed 3/3 live tests, ~193 ms

Cultural and Historic Places listed on the National Historic Register for Scott County, Kentucky.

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
  "action": "government.usgis_georgetown_sco_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Georgetown-Scott County Planning Co…

`government.usgis_georgetown_sco_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~82 ms

Get rows from any data layer published by Georgetown-Scott County Planning Commission GIS

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"ScottCntyBndry"` |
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
  "action": "government.usgis_georgetown_sco_rows.get",
  "inputs": {
    "service": "ScottCntyBndry",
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

