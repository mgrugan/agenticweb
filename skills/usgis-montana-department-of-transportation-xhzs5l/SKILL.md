# Montana Department of Transportation

Public records and map data published by Montana Department of Transportation in the United States: BLM Lands, BIA Lands, Central Arizona Wildlife Survey.

- **Category:** government
- **Website:** https://services5.arcgis.com/XhZs5lLsWDmZpTlD/arcgis/rest/services
- **API:** https://services5.arcgis.com/XhZs5lLsWDmZpTlD/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Montana Department of Transportation

`government.usgis_montana_depart_services.list` · `GET /services` · passed 3/3 live tests, ~619 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_montana_depart_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Central Arizona Wildlife Survey (Montana Department of Transportation)

`government.usgis_montana_depart_top3.get` · `GET /services/service_d0c368d7eaec4e2d8511fc08ee6740f4/FeatureServer/0/query` · passed 3/3 live tests, ~174 ms

Central Arizona Wildlife Survey, published by Montana Department of Transportation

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
  "action": "government.usgis_montana_depart_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

## Not used

- `/services/BLM_Lands/FeatureServer/0/query`: failed live test: site returned an error
- `/services/BIA_Lands/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

