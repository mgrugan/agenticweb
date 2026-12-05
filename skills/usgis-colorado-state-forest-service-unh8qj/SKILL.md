# Colorado State Forest Service

Public records and map data published by Colorado State Forest Service in the United States: Mountain Pine Beetle 2022, Mountain Pine Beetle 2024, Mountain Pine Beetle 2023.

- **Category:** government
- **Website:** https://services3.arcgis.com/unh8qj8OkZd7wlfi/arcgis/rest/services
- **API:** https://services3.arcgis.com/unh8qj8OkZd7wlfi/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Colorado State Forest Service

`government.usgis_colorado_state_services.list` · `GET /services` · passed 3/3 live tests, ~228 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_colorado_state_services.list",
  "inputs": {
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

## Not used

- `/services/Mountain_Pine_Beetle_2022/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Mountain_Pine_Beetle_2024/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Mountain_Pine_Beetle_2023/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

