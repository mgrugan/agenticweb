# Grant County Development Services Planning unit

Public records and map data published by Grant County Development Services Planning unit in the United States: Parcel Sales, Parcels, PUD Commissioner Districts.

- **Category:** government
- **Website:** https://services2.arcgis.com/hQZvdtFxRzJpMtdS/arcgis/rest/services
- **API:** https://services2.arcgis.com/hQZvdtFxRzJpMtdS/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Grant County Development Services Pla…

`government.usgis_grant_county_d_services.list` · `GET /services` · passed 3/3 live tests, ~488 ms

List the map data services published by Grant County Development Services Planning unit

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_grant_county_d_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Parcel Sales (Grant County Development Services Planning unit)

`government.usgis_grant_county_d_top1.get` · `GET /services/Parcel_Sales/FeatureServer/0/query` · passed 3/3 live tests, ~63 ms

Qualifying parcel sales located in Grant County, WA.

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
  "action": "government.usgis_grant_county_d_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Parcels (Grant County Development Services Planning unit)

`government.usgis_grant_county_d_top2.get` · `GET /services/Parcels/FeatureServer/0/query` · passed 3/3 live tests, ~81 ms

Polygons representing Grant County, Washington land parcels.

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
  "action": "government.usgis_grant_county_d_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### PUD Commissioner Districts (Grant County Development Services Planning unit)

`government.usgis_grant_county_d_top3.get` · `GET /services/PUD_Commissioner_Districts/FeatureServer/1/query` · passed 3/3 live tests, ~113 ms

Polygons representing the Commissioner Districts for Grant County Public Utility District #2.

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
  "action": "government.usgis_grant_county_d_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Grant County Development Services P…

`government.usgis_grant_county_d_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~35 ms

Get rows from any data layer published by Grant County Development Services Planning unit

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Parcel_Sales"` |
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
  "action": "government.usgis_grant_county_d_rows.get",
  "inputs": {
    "service": "Parcel_Sales",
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

