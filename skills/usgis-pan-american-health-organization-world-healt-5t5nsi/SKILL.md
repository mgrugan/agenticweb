# Pan American Health Organization - World Health Organization

Public records and map data published by Pan American Health Organization - World Health Organization in the United States: EURO COVID ADM0, EURO COVID19 ADM0 Cases, LAYER Americas 1st Level Administrative Boundaries 2019.

- **Category:** government
- **Website:** https://services.arcgis.com/5T5nSi527N4F7luB/arcgis/rest/services
- **API:** https://services.arcgis.com/5T5nSi527N4F7luB/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Pan American Health Organization - Wo…

`government.usgis_pan_american_h_services.list` · `GET /services` · passed 3/3 live tests, ~4400 ms

List the map data services published by Pan American Health Organization - World Health Organization

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_pan_american_h_services.list",
  "inputs": {
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

## Not used

- `/services/EURO_COVID_ADM0/FeatureServer/0/query`: failed live test: site returned an error
- `/services/EURO_COVID19_ADM0_Cases/FeatureServer/0/query`: failed live test: site returned an error
- `/services/1st_Administrative_Boundaries/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

