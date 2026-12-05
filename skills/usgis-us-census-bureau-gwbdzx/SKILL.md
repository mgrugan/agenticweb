# US Census Bureau

Public records and map data published by US Census Bureau in the United States: TSA TabularJoin vince, Colleges, TSA Tabular Join.

- **Category:** government
- **Website:** https://services1.arcgis.com/GWbDzXVIBphv2Dgx/arcgis/rest/services
- **API:** https://services1.arcgis.com/GWbDzXVIBphv2Dgx/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by US Census Bureau

`government.usgis_us_census_bure_services.list` · `GET /services` · passed 3/3 live tests, ~1231 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_us_census_bure_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Colleges (US Census Bureau)

`government.usgis_us_census_bure_top2.get` · `GET /services/Colleges/FeatureServer/0/query` · passed 3/3 live tests, ~192 ms

U.S. Colleges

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
  "action": "government.usgis_us_census_bure_top2.get",
  "inputs": {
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

- `/services/TSA_TabularJoin_vince/FeatureServer/0/query`: failed live test: site returned an error
- `/services/TSA_TabularJoin/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

