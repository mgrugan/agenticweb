# Compiled by Franklin County Appraiser

Public records and map data published by Compiled by Franklin County Appraiser in the United States: Appraiser Parcel Search WFL1, Ottawa City Limits, CITY LIMITS.

- **Category:** government
- **Website:** https://services1.arcgis.com/Cdr6tOjJ99MjOR6x/arcgis/rest/services
- **API:** https://services1.arcgis.com/Cdr6tOjJ99MjOR6x/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Compiled by Franklin County Appraiser

`government.usgis_compiled_by_fr_services.list` · `GET /services` · passed 3/3 live tests, ~132 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_compiled_by_fr_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Appraiser Parcel Search WFL1 (Compiled by Franklin County Appraiser)

`government.usgis_compiled_by_fr_top1.get` · `GET /services/Appraiser_Parcel_Search_WFL1/FeatureServer/1/query` · passed 3/3 live tests, ~134 ms

Appraiser Parcel Search WFL1, published by Compiled by Franklin County Appraiser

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
  "action": "government.usgis_compiled_by_fr_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Compiled by Franklin County Appraiser

`government.usgis_compiled_by_fr_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~131 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Appraiser_Parcel_Search_WFL1"` |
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
  "action": "government.usgis_compiled_by_fr_rows.get",
  "inputs": {
    "service": "Appraiser_Parcel_Search_WFL1",
    "layer": 1,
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

- `/services/Ottawa_City_Limits/FeatureServer/0/query`: failed live test: site returned an error
- `/services/CITY_LIMITS/FeatureServer/0/query`: failed live test: site returned an error

