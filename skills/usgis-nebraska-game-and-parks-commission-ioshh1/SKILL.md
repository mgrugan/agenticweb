# Nebraska Game and Parks Commission

Public records and map data published by Nebraska Game and Parks Commission in the United States: Light Goose Conservation Zones, Waterfowl Teal Zones, Antelope Hunting Units.

- **Category:** government
- **Website:** https://services5.arcgis.com/IOshH1zLrIieqrNk/arcgis/rest/services
- **API:** https://services5.arcgis.com/IOshH1zLrIieqrNk/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Nebraska Game and Parks Commission

`government.usgis_nebraska_game_services.list` · `GET /services` · passed 3/3 live tests, ~758 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_nebraska_game_services.list",
  "inputs": {
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

## Not used

- `/services/light_goose_data/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Teal_Data/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Antelope_Hunting_Units_2022/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

