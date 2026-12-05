# Oklahoma Conservation Commission

Public records and map data published by Oklahoma Conservation Commission in the United States: Oklahoma Schools, Oklahoma Senate Districts (2020 Census), Invasive Woody Species Cost Share.

- **Category:** government
- **Website:** https://services2.arcgis.com/3zoSvkITBUDnMQug/arcgis/rest/services
- **API:** https://services2.arcgis.com/3zoSvkITBUDnMQug/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Oklahoma Conservation Commission

`government.usgis_oklahoma_conse_services.list` · `GET /services` · passed 3/3 live tests, ~246 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_oklahoma_conse_services.list",
  "inputs": {
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

## Not used

- `/services/Oklahoma_Public_Schools/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Senate_Districts_2024/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Invasive_Woody_Species_Cost_Share/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

