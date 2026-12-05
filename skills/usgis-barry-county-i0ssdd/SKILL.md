# Barry County

Public records and map data published by Barry County in the United States: Local Units, Parcels PublicViewer View, Parcels (Open Data).

- **Category:** government
- **Website:** https://services.arcgis.com/i0SsdDzLI3mLGmPR/arcgis/rest/services
- **API:** https://services.arcgis.com/i0SsdDzLI3mLGmPR/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Barry County

`government.usgis_barry_county_i_services.list` · `GET /services` · passed 3/3 live tests, ~173 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_barry_county_i_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Local Units (Barry County)

`government.usgis_barry_county_i_top1.get` · `GET /services/Local_Unit_Boundaries_view/FeatureServer/20/query` · passed 3/3 live tests, ~122 ms

Local unit boundaries within Barry County.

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
  "action": "government.usgis_barry_county_i_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Parcels PublicViewer View (Barry County)

`government.usgis_barry_county_i_top2.get` · `GET /services/Parcels_PublicViewer_View/FeatureServer/14/query` · passed 3/3 live tests, ~107 ms

This layer provides a public, view‑only display of Barry County parcel information for use in zoning maps, public applications, and general property research. It includes parcel geometry along with owner and property attributes that are appropriate for public viewing. All data is presented in a read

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
  "action": "government.usgis_barry_county_i_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Barry County

`government.usgis_barry_county_i_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~69 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Local_Unit_Boundaries_view"` |
| `layer` | yes | integer | `20` |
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
  "action": "government.usgis_barry_county_i_rows.get",
  "inputs": {
    "service": "Local_Unit_Boundaries_view",
    "layer": 20,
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

- `/services/Parcels_OpenData_View/FeatureServer/14/query`: failed live test: site returned an error

