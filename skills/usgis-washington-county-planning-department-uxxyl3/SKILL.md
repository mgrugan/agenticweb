# Washington County Planning Department

Public records and map data published by Washington County Planning Department in the United States: HGR Terminals, HGR Sidewalks, HGR Road.

- **Category:** government
- **Website:** https://services2.arcgis.com/uxxyl33jRTSmjre5/arcgis/rest/services
- **API:** https://services2.arcgis.com/uxxyl33jRTSmjre5/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Washington County Planning Department

`government.usgis_washington_cou_services.list` · `GET /services` · passed 3/3 live tests, ~1973 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_washington_cou_services.list",
  "inputs": {
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

## Not used

- `/services/HGR_Terminals/FeatureServer/0/query`: failed live test: site returned an error
- `/services/HGR_Sidewalks/FeatureServer/0/query`: failed live test: site returned an error
- `/services/HGR_Road/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

