# Wisconsin Legislative Technology Services Bureau

Public records and map data published by Wisconsin Legislative Technology Services Bureau in the United States: Wisconsin County Boundaries, Bozeman MT Tile Index, Langlade County Municipalities.

- **Category:** government
- **Website:** https://services7.arcgis.com/wDLeIqfs18hKdUWd/arcgis/rest/services
- **API:** https://services7.arcgis.com/wDLeIqfs18hKdUWd/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Wisconsin Legislative Technology Serv…

`government.usgis_wisconsin_legi_services.list` · `GET /services` · passed 3/3 live tests, ~1242 ms

List the map data services published by Wisconsin Legislative Technology Services Bureau

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_wisconsin_legi_services.list",
  "inputs": {
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services7.arcgis.com.

## Not used

- `/services/Wisconsin_County_Boundaries/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Bozeman_MT_Tile_Index_UTM/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Langlade_County_Municipalities/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

