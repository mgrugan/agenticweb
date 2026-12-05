# S&P Global Energy

Public records and map data published by S&P Global Energy in the United States: Wind and Solar 22.1 25 25.1 27.1 bycountry, AF Imports Exports, IRA Wind and Solar 24 BOEM areas.

- **Category:** government
- **Website:** https://services2.arcgis.com/qyhIwgTR80dzQD7l/arcgis/rest/services
- **API:** https://services2.arcgis.com/qyhIwgTR80dzQD7l/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by S&P Global Energy

`government.usgis_s_p_global_ene_services.list` · `GET /services` · passed 3/3 live tests, ~779 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_s_p_global_ene_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### AF Imports Exports (S&P Global Energy)

`government.usgis_s_p_global_ene_top2.get` · `GET /services/AF_Imports_Exports/FeatureServer/15/query` · passed 3/3 live tests, ~166 ms

AF Imports Exports, published by S&P Global Energy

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
  "action": "government.usgis_s_p_global_ene_top2.get",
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

- `/services/Wind_and_Solar_22a_25_25a_27a_bycountry/FeatureServer/0/query`: failed live test: site returned an error
- `/services/BOEM_lease_plan_areas/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

