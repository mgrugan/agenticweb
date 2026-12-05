# Town of Normal

Public records and map data published by Town of Normal in the United States: ConstitutionTrail, Parking public, Park Facilities Audit Data.

- **Category:** government
- **Website:** https://services2.arcgis.com/iXvQvjNLkAH7PI1v/arcgis/rest/services
- **API:** https://services2.arcgis.com/iXvQvjNLkAH7PI1v/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Town of Normal

`government.usgis_town_of_normal_services.list` · `GET /services` · passed 3/3 live tests, ~320 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_town_of_normal_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### ConstitutionTrail (Town of Normal)

`government.usgis_town_of_normal_top1.get` · `GET /services/ConstitutionTrail_/FeatureServer/0/query` · passed 3/3 live tests, ~178 ms

The Constitution Trail is full of points of interest and has a large volume of users.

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
  "action": "government.usgis_town_of_normal_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Park Facilities Audit Data (Town of Normal)

`government.usgis_town_of_normal_top3.get` · `GET /services/ParkFacilitiesAudit_v2/FeatureServer/0/query` · passed 3/3 live tests, ~289 ms

A web layer containing Park Facilities and Assets for assessment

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
  "action": "government.usgis_town_of_normal_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Town of Normal

`government.usgis_town_of_normal_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~66 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"ConstitutionTrail_"` |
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
  "action": "government.usgis_town_of_normal_rows.get",
  "inputs": {
    "service": "ConstitutionTrail_",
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

## Not used

- `/services/Parking_public_1a0642b4081f4fd3ab1a211ea6d51c38/FeatureServer/0/query`: failed live test: site returned an error

