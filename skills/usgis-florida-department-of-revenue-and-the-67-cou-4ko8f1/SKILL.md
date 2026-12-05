# Florida Department of Revenue and the 67 - County Property Appraisers.

Public records and map data published by Florida Department of Revenue and the 67 - County Property Appraisers. in the United States: Member and Church Addresses2 WFL1, Trenton Tax Blocks, City Limits Pensacola Florida.

- **Category:** government
- **Website:** https://services.arcgis.com/4Ko8f1mCWFLyY4NV/arcgis/rest/services
- **API:** https://services.arcgis.com/4Ko8f1mCWFLyY4NV/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Florida Department of Revenue and the…

`government.usgis_florida_depart_services.list` · `GET /services` · passed 3/3 live tests, ~3562 ms

List the map data services published by Florida Department of Revenue and the 67 - County Property Appraisers.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_florida_depart_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Member and Church Addresses2 WFL1 (Florida Department of Revenue and the 67 -…

`government.usgis_florida_depart_top1.get` · `GET /services/Member_and_Church_Addresses2_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~128 ms

Member and Church Addresses2 WFL1, published by Florida Department of Revenue and the 67 - County Property Appraisers.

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
  "action": "government.usgis_florida_depart_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Florida Department of Revenue and t…

`government.usgis_florida_depart_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~106 ms

Get rows from any data layer published by Florida Department of Revenue and the 67 - County Property Appraisers.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Member_and_Church_Addresses2_WFL1"` |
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
  "action": "government.usgis_florida_depart_rows.get",
  "inputs": {
    "service": "Member_and_Church_Addresses2_WFL1",
    "layer": 0,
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

- `/services/Trenton_Tax_Blocks/FeatureServer/0/query`: failed live test: site returned an error
- `/services/City_Limits_Florida/FeatureServer/0/query`: failed live test: site returned an error

