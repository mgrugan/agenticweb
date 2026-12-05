# Knoxville Regional Transportation Planning Organization

Public records and map data published by Knoxville Regional Transportation Planning Organization in the United States: GreenwayTotheSmokies, BikePedCrash2020, Crashes.

- **Category:** government
- **Website:** https://services2.arcgis.com/Gypl21NmiWS1cM7h/arcgis/rest/services
- **API:** https://services2.arcgis.com/Gypl21NmiWS1cM7h/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Knoxville Regional Transportation Pla…

`government.usgis_knoxville_regi_services.list` · `GET /services` · passed 3/3 live tests, ~585 ms

List the map data services published by Knoxville Regional Transportation Planning Organization

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_knoxville_regi_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### GreenwayTotheSmokies (Knoxville Regional Transportation Planning Organization)

`government.usgis_knoxville_regi_top1.get` · `GET /services/GreenwayTotheSmokies/FeatureServer/0/query` · passed 3/3 live tests, ~114 ms

Greenway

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
  "action": "government.usgis_knoxville_regi_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Crashes (Knoxville Regional Transportation Planning Organization)

`government.usgis_knoxville_regi_top3.get` · `GET /services/Crashes/FeatureServer/0/query` · passed 3/3 live tests, ~326 ms

Crashes in the Knoxville TPO Planning Area between Jan 1, 2015 and Sep 30, 2026.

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
  "action": "government.usgis_knoxville_regi_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Knoxville Regional Transportation P…

`government.usgis_knoxville_regi_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~68 ms

Get rows from any data layer published by Knoxville Regional Transportation Planning Organization

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"GreenwayTotheSmokies"` |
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
  "action": "government.usgis_knoxville_regi_rows.get",
  "inputs": {
    "service": "GreenwayTotheSmokies",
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

- `/services/BikePedCrash2020/FeatureServer/0/query`: failed live test: site returned an error

