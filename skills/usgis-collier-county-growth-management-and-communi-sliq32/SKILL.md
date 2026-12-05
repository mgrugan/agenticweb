# Collier County Growth Management and Community Development

Public records and map data published by Collier County Growth Management and Community Development in the United States: Collier County Site Address Points, Collier County Road Centerlines, Collier County Parcels.

- **Category:** government
- **Website:** https://services2.arcgis.com/SlIq32SqARUHIhSx/arcgis/rest/services
- **API:** https://services2.arcgis.com/SlIq32SqARUHIhSx/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Collier County Growth Management and …

`government.usgis_collier_county_services.list` · `GET /services` · passed 3/3 live tests, ~473 ms

List the map data services published by Collier County Growth Management and Community Development

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_collier_county_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Collier County Road Centerlines (Collier County Growth Management and Communi…

`government.usgis_collier_county_top2.get` · `GET /services/Road_Centerlines_A/FeatureServer/4/query` · passed 3/3 live tests, ~154 ms

Master dataset of road centerlines for Collier County, Florida, supporting addressing, navigation, and planning needs.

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
  "action": "government.usgis_collier_county_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Collier County Parcels (Collier County Growth Management and Community Develo…

`government.usgis_collier_county_top3.get` · `GET /services/Parcels/FeatureServer/42/query` · passed 3/3 live tests, ~83 ms

Editable parcel boundary and ownership data for South Florida, assisting in land management, urban planning, and property verification.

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
  "action": "government.usgis_collier_county_top3.get",
  "inputs": {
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

- `/services/Site_Address_Points_b/FeatureServer/3/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

