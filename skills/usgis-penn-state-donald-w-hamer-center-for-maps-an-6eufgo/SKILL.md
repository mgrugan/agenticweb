# Penn State Donald W. Hamer Center for Maps and Geospatial Information

Public records and map data published by Penn State Donald W. Hamer Center for Maps and Geospatial Information in the United States: Members by Region, PA StateTesting, Bucks Chester Montgomery County Index polygons.

- **Category:** government
- **Website:** https://services9.arcgis.com/6EuFgO4fLTqfNOhu/arcgis/rest/services
- **API:** https://services9.arcgis.com/6EuFgO4fLTqfNOhu/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Members by Region (Penn State Donald W. Hamer Center for Maps and Geospatial …

`government.usgis_penn_state_don_top1.get` · `GET /services/Members_by_Region/FeatureServer/0/query` · passed 3/3 live tests, ~102 ms

ASPRS Region Membership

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
  "action": "government.usgis_penn_state_don_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Bucks Chester Montgomery County Index polygons (Penn State Donald W. Hamer Ce…

`government.usgis_penn_state_don_top3.get` · `GET /services/Bucks_Chester_Montgomery_County_Index_polygons/FeatureServer/0/query` · passed 3/3 live tests, ~84 ms

Shows the extent of the Sanborn maps of the south eastern PA, including, Bucks, Chester, Delaware, and Montgomery counties.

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
  "action": "government.usgis_penn_state_don_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Penn State Donald W. Hamer Center f…

`government.usgis_penn_state_don_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~32 ms

Get rows from any data layer published by Penn State Donald W. Hamer Center for Maps and Geospatial Information

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Members_by_Region"` |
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
  "action": "government.usgis_penn_state_don_rows.get",
  "inputs": {
    "service": "Members_by_Region",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services9.arcgis.com.

## Not used

- `/services`: failed live test: response exceeds 1000000 bytes
- `/services/PA_StateTesting/FeatureServer/0/query`: failed live test: site returned an error

