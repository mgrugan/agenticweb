# Virginia Department of Emergency Management (VDEM)

Public records and map data published by Virginia Department of Emergency Management (VDEM) in the United States: Virginia Hurricane Evacuation Zones (2020 Update), Know Your Zone Online Tool - display data, Hurricane Evacuation [State] Routes.

- **Category:** government
- **Website:** https://services3.arcgis.com/qVupYidwzMKkDQzr/arcgis/rest/services
- **API:** https://services3.arcgis.com/qVupYidwzMKkDQzr/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Virginia Department of Emergency Mana…

`government.usgis_virginia_depar_services.list` · `GET /services` · passed 3/3 live tests, ~293 ms

List the map data services published by Virginia Department of Emergency Management (VDEM)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_virginia_depar_services.list",
  "inputs": {
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

## Not used

- `/services/Virginia_Evacuation_Zones_2020/FeatureServer/0/query`: failed live test: site returned an error
- `/services/KYZ_display_data/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Hurricane_Evacuation_Routes/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

