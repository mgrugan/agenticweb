# New Jersey Pinelands Commission

Public records and map data published by New Jersey Pinelands Commission in the United States: Pinelands Municipal Zoning, Pinelands Protection Act 1979, Pinelands Area.

- **Category:** government
- **Website:** https://services1.arcgis.com/nCm6SZaiGMuGX35l/arcgis/rest/services
- **API:** https://services1.arcgis.com/nCm6SZaiGMuGX35l/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by New Jersey Pinelands Commission

`government.usgis_new_jersey_pin_services.list` · `GET /services` · passed 3/3 live tests, ~110 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_new_jersey_pin_services.list",
  "inputs": {
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services1.arcgis.com.

## Not used

- `/services/Pinelands_Municipal_Zoning/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Pinelands_Protection_Act_1979/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Pinelands_Area/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

