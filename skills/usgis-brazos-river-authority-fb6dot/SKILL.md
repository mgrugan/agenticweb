# Brazos River Authority

Public records and map data published by Brazos River Authority in the United States: PK Trails, PK Public Use Areas.

- **Category:** government
- **Website:** https://services5.arcgis.com/fb6dotxKlJMQjwIi/arcgis/rest/services
- **API:** https://services5.arcgis.com/fb6dotxKlJMQjwIi/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Brazos River Authority

`government.usgis_brazos_river_a_services.list` · `GET /services` · passed 3/3 live tests, ~230 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_brazos_river_a_services.list",
  "inputs": {
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

## Not used

- `/services/PossumKingdomTrails/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Possum_Kingdom_Public_Use_Areas_2017/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

