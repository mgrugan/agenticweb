# City of Santa Clara

Public records and map data published by City of Santa Clara in the United States: Operational Boundary.

- **Category:** government
- **Website:** https://services2.arcgis.com/evwJC31SSJVvbZfF/arcgis/rest/services
- **API:** https://services2.arcgis.com/evwJC31SSJVvbZfF/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by City of Santa Clara

`government.usgis_city_of_santa_services.list` · `GET /services` · passed 3/3 live tests, ~576 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_city_of_santa_services.list",
  "inputs": {
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

## Not used

- `/services/Operational_Boundary/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

