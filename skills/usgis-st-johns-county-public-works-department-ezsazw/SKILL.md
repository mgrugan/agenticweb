# St. Johns County Public Works Department

Public records and map data published by St. Johns County Public Works Department in the United States: RB Zone, City.

- **Category:** government
- **Website:** https://services.arcgis.com/EzsazWbpzy8Fv5VV/arcgis/rest/services
- **API:** https://services.arcgis.com/EzsazWbpzy8Fv5VV/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by St. Johns County Public Works Department

`government.usgis_st_johns_count_services.list` · `GET /services` · passed 3/3 live tests, ~348 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_st_johns_count_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### City (St. Johns County Public Works Department)

`government.usgis_st_johns_count_top2.get` · `GET /services/City/FeatureServer/0/query` · passed 3/3 live tests, ~98 ms

The city limit data layer is used for mapping purposes to identify whether a feature such as a parcel is located within or outside the city limits.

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
  "action": "government.usgis_st_johns_count_top2.get",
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

- `/services/RB_Zone/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

