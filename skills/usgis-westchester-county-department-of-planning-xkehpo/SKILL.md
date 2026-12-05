# Westchester County Department of Planning

Public records and map data published by Westchester County Department of Planning in the United States: Parks and Open Space, txp wcmun, New York State Department of Environmental Conservation (NYSDEC) Data for Westchester Cou.

- **Category:** government
- **Website:** https://services.arcgis.com/XKEHpOulfycN9cGC/arcgis/rest/services
- **API:** https://services.arcgis.com/XKEHpOulfycN9cGC/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Westchester County Department of Plan…

`government.usgis_westchester_co_services.list` · `GET /services` · passed 3/3 live tests, ~1498 ms

List the map data services published by Westchester County Department of Planning

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_westchester_co_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Txp wcmun (Westchester County Department of Planning)

`government.usgis_westchester_co_top2.get` · `GET /services/txp_wcmun/FeatureServer/0/query` · passed 3/3 live tests, ~659 ms

Westchester County Municipal Boundary layer exclusively to support the Tax Parcel Viewer Application.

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
  "action": "government.usgis_westchester_co_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### New York State Department of Environmental Conservation (NYSDEC) Data for Wes…

`government.usgis_westchester_co_top3.get` · `GET /services/DECdata/FeatureServer/0/query` · passed 3/3 live tests, ~160 ms

This is a group of data downloaded from the DEC and edited to show only features in Westchester County. These datasets are not maintained by Westchester County GIS and there is no defined schedule for future downloads from NYSDEC.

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
  "action": "government.usgis_westchester_co_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

## Not used

- `/services/Parks_and_Open_Space/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

