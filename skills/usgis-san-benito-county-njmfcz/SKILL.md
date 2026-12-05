# San Benito County

Public records and map data published by San Benito County in the United States: San Benito County Boundaries, COSBAccela, Hollister, CA City Limit.

- **Category:** government
- **Website:** https://services2.arcgis.com/NjMFCzThTMQy3AJa/arcgis/rest/services
- **API:** https://services2.arcgis.com/NjMFCzThTMQy3AJa/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by San Benito County

`government.usgis_san_benito_cou_services.list` · `GET /services` · passed 3/3 live tests, ~1088 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_san_benito_cou_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### COSBAccela (San Benito County)

`government.usgis_san_benito_cou_top2.get` · `GET /services/COSBAccela/FeatureServer/0/query` · passed 3/3 live tests, ~92 ms

COSBAccela, published by San Benito County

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
  "action": "government.usgis_san_benito_cou_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Hollister, CA City Limit (San Benito County)

`government.usgis_san_benito_cou_top3.get` · `GET /services/CityLimitHollister/FeatureServer/0/query` · passed 3/3 live tests, ~102 ms

City of Hollister City Limit Feature Service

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
  "action": "government.usgis_san_benito_cou_top3.get",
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

- `/services/San_Benito_County_Boundaries/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

