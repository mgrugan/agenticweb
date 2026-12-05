# Whatcom County

Public records and map data published by Whatcom County in the United States: City Limits, RoadClosures public, Ballot Drop Box Locations.

- **Category:** government
- **Website:** https://services1.arcgis.com/6jEyBm2OMIBxuM1E/arcgis/rest/services
- **API:** https://services1.arcgis.com/6jEyBm2OMIBxuM1E/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Whatcom County

`government.usgis_whatcom_county_services.list` · `GET /services` · passed 3/3 live tests, ~258 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_whatcom_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### City Limits (Whatcom County)

`government.usgis_whatcom_county_top1.get` · `GET /services/City_Limits_Public/FeatureServer/0/query` · passed 3/3 live tests, ~172 ms

Municipal Boundaries for incorporated cities in Whatcom County, Washington.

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
  "action": "government.usgis_whatcom_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### RoadClosures public (Whatcom County)

`government.usgis_whatcom_county_top2.get` · `GET /services/RoadClosures_public_dec1fff94c6a4de49fd2db6af5d9a75d/FeatureServer/0/query` · passed 3/3 live tests, ~216 ms

A public feature layer view used to share current, planned, and past road blocks, closures, and detour routes.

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
  "action": "government.usgis_whatcom_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Ballot Drop Box Locations (Whatcom County)

`government.usgis_whatcom_county_top3.get` · `GET /services/Ballot_Drop_Box_Locations_1/FeatureServer/0/query` · passed 3/3 live tests, ~194 ms

Ballot Drop Box Locations in Whatcom County, WA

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
  "action": "government.usgis_whatcom_county_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Whatcom County

`government.usgis_whatcom_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~103 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"City_Limits_Public"` |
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
  "action": "government.usgis_whatcom_county_rows.get",
  "inputs": {
    "service": "City_Limits_Public",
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

