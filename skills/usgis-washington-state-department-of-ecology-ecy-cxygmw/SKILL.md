# Washington State Department of Ecology (ECY)

Public records and map data published by Washington State Department of Ecology (ECY) in the United States: Field Hydrography, Reporting Watershed Boundaries (hosted).

- **Category:** government
- **Website:** https://services3.arcgis.com/CxYgmwdx507LY5lO/arcgis/rest/services
- **API:** https://services3.arcgis.com/CxYgmwdx507LY5lO/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Field Hydrography (Washington State Department of Ecology (ECY))

`government.usgis_washington_sta_top1.get` · `GET /services/Field_Hydrography/FeatureServer/4/query` · passed 3/3 live tests, ~110 ms

This vector tile dataset represents select hydrographic features intended for field use. The data is sourced from the National Hydrography Dataset (NHD) of Washington State as well as river miles from the USGS and Washington Department of Fish and Wildlife.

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
  "action": "government.usgis_washington_sta_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Reporting Watershed Boundaries (hosted) (Washington State Department of Ecolo…

`government.usgis_washington_sta_top2.get` · `GET /services/ReportingWatershedBoundaries_watershed_ply/FeatureServer/0/query` · passed 3/3 live tests, ~108 ms

ReportingWatershedBoundaries_watershed_ply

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
  "action": "government.usgis_washington_sta_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Washington State Department of Ecol…

`government.usgis_washington_sta_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~47 ms

Get rows from any data layer published by Washington State Department of Ecology (ECY)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Field_Hydrography"` |
| `layer` | yes | integer | `4` |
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
  "action": "government.usgis_washington_sta_rows.get",
  "inputs": {
    "service": "Field_Hydrography",
    "layer": 4,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

## Not used

- `/services`: failed live test: unstable response shape

