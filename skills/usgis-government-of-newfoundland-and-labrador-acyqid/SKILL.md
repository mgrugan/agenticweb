# Government of Newfoundland and Labrador

Public records and map data published by Government of Newfoundland and Labrador in the United States: FAL - Wildfire, FAL - Fire Weather Index.

- **Category:** government
- **Website:** https://services8.arcgis.com/aCyQID5qQcyrJMm2/arcgis/rest/services
- **API:** https://services8.arcgis.com/aCyQID5qQcyrJMm2/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Government of Newfoundland and Labrador

`government.usgis_government_of_services.list` · `GET /services` · passed 3/3 live tests, ~275 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_government_of_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### FAL - Wildfire (Government of Newfoundland and Labrador)

`government.usgis_government_of_top1.get` · `GET /services/FFA_Wildfire/FeatureServer/1/query` · passed 3/3 live tests, ~58 ms

This service contains fire data as administered by Forest Engineering and Industry Services, Department of Forestry, Agriculture and Lands. The information present within this dataset represents the most current information available at this time.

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
  "action": "government.usgis_government_of_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### FAL - Fire Weather Index (Government of Newfoundland and Labrador)

`government.usgis_government_of_top2.get` · `GET /services/FB_FWI_RO/FeatureServer/0/query` · passed 3/3 live tests, ~83 ms

This layer represents the authoritative Fire Weather Index (FWI) layer. This layer is designed to illustrate the FWI regions, their respective fire weather index, and any pertinent fire bans in place. It is updated daily at 1:10 PM NST.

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
  "action": "government.usgis_government_of_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Government of Newfoundland and Labr…

`government.usgis_government_of_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~30 ms

Get rows from any data layer published by Government of Newfoundland and Labrador

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"FFA_Wildfire"` |
| `layer` | yes | integer | `1` |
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
  "action": "government.usgis_government_of_rows.get",
  "inputs": {
    "service": "FFA_Wildfire",
    "layer": 1,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services8.arcgis.com.

