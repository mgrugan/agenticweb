# National Trust for Historic Preservation

Public records and map data published by National Trust for Historic Preservation in the United States: Route 66 Database, AZ RTE 66 Adaptive Reuse WFL1.

- **Category:** government
- **Website:** https://services3.arcgis.com/8mRVhBBtAu5eqZUu/arcgis/rest/services
- **API:** https://services3.arcgis.com/8mRVhBBtAu5eqZUu/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by National Trust for Historic Preservation

`government.usgis_national_trust_services.list` · `GET /services` · passed 3/3 live tests, ~532 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_national_trust_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### AZ RTE 66 Adaptive Reuse WFL1 (National Trust for Historic Preservation)

`government.usgis_national_trust_top2.get` · `GET /services/AZ_RTE_66_Adaptive_Reuse_WFL1/FeatureServer/3/query` · passed 3/3 live tests, ~147 ms

AZ RTE 66 Adaptive Reuse WFL1, published by National Trust for Historic Preservation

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
  "action": "government.usgis_national_trust_top2.get",
  "inputs": {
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

- `/services/Route_66_Database/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

