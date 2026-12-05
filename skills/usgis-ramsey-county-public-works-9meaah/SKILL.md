# Ramsey County Public Works

Public records and map data published by Ramsey County Public Works in the United States: PAULIE, Small Area Plans, DowntownParkingv5 view.

- **Category:** government
- **Website:** https://services1.arcgis.com/9meaaHE3uiba0zr8/arcgis/rest/services
- **API:** https://services1.arcgis.com/9meaaHE3uiba0zr8/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Ramsey County Public Works

`government.usgis_ramsey_county_services.list` · `GET /services` · passed 3/3 live tests, ~580 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_ramsey_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### PAULIE (Ramsey County Public Works)

`government.usgis_ramsey_county_top1.get` · `GET /services/PAULIE/FeatureServer/0/query` · passed 3/3 live tests, ~51 ms

PAULIE, published by Ramsey County Public Works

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
  "action": "government.usgis_ramsey_county_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Small Area Plans (Ramsey County Public Works)

`government.usgis_ramsey_county_top2.get` · `GET /services/Small_Area_Plans_Map/FeatureServer/0/query` · passed 3/3 live tests, ~59 ms

This is the dataset to support the Small Area Plans map. Current as of March 1, 2016.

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
  "action": "government.usgis_ramsey_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Ramsey County Public Works

`government.usgis_ramsey_county_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~69 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"PAULIE"` |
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
  "action": "government.usgis_ramsey_county_rows.get",
  "inputs": {
    "service": "PAULIE",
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

## Not used

- `/services/DowntownParkingv5_view/FeatureServer/0/query`: failed live test: site returned an error

