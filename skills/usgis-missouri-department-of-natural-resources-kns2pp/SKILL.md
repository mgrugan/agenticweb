# Missouri Department of Natural Resources

Public records and map data published by Missouri Department of Natural Resources in the United States: MO 2018 Sinkholes, MO County LiDAR Index, MissouriLiDARMetadata.

- **Category:** government
- **Website:** https://services2.arcgis.com/kNS2ppBA4rwAQQZy/arcgis/rest/services
- **API:** https://services2.arcgis.com/kNS2ppBA4rwAQQZy/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Missouri Department of Natural Resources

`government.usgis_missouri_depar_services.list` · `GET /services` · passed 3/3 live tests, ~823 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_missouri_depar_services.list",
  "inputs": {
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

## Not used

- `/services/MO_2018_Sinkholes/FeatureServer/0/query`: failed live test: site returned an error
- `/services/MO_County_LiDAR_Index/FeatureServer/0/query`: failed live test: site returned an error
- `/services/MissouriLiDARMetadata/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

