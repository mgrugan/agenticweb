# Weld County GIS Weld County Public Works

Public records and map data published by Weld County GIS Weld County Public Works in the United States: Parcels open data, CountyBuildings, Election VotingLocations.

- **Category:** government
- **Website:** https://services.arcgis.com/ewjSqmSyHJnkfBLL/arcgis/rest/services
- **API:** https://services.arcgis.com/ewjSqmSyHJnkfBLL/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Weld County GIS Weld County Public Works

`government.usgis_weld_county_gi_services.list` · `GET /services` · passed 3/3 live tests, ~320 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_weld_county_gi_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Parcels open data (Weld County GIS Weld County Public Works)

`government.usgis_weld_county_gi_top1.get` · `GET /services/Parcels_open_data/FeatureServer/0/query` · passed 3/3 live tests, ~88 ms

Parcels open data, published by Weld County GIS Weld County Public Works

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
  "action": "government.usgis_weld_county_gi_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CountyBuildings (Weld County GIS Weld County Public Works)

`government.usgis_weld_county_gi_top2.get` · `GET /services/CountyBuildings/FeatureServer/0/query` · passed 3/3 live tests, ~784 ms

County Buildings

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
  "action": "government.usgis_weld_county_gi_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Election VotingLocations (Weld County GIS Weld County Public Works)

`government.usgis_weld_county_gi_top3.get` · `GET /services/Election_VotingLocations/FeatureServer/0/query` · passed 3/3 live tests, ~111 ms

Voting locations in Weld County for the upcoming current election.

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
  "action": "government.usgis_weld_county_gi_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Weld County GIS Weld County Public …

`government.usgis_weld_county_gi_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~105 ms

Get rows from any data layer published by Weld County GIS Weld County Public Works

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Parcels_open_data"` |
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
  "action": "government.usgis_weld_county_gi_rows.get",
  "inputs": {
    "service": "Parcels_open_data",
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

