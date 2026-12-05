# spartagis.ncem.org

Public records and map data published by spartagis.ncem.org in the United States: Stream Centerlines, North Carolina Flood Hazard Areas-Prelim.

- **Category:** government
- **Website:** https://spartagis.ncem.org/arcgis/rest/services
- **API:** https://spartagis.ncem.org/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by spartagis.ncem.org

`government.usgis_spartagis_ncem_services.list` · `GET /services` · passed 3/3 live tests, ~577 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_spartagis_ncem_services.list",
  "inputs": {
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://spartagis.ncem.org.

## Not used

- `/services/Public/FRIS_FloodZones/MapServer/0/query`: failed live test: site returned an error
- `/services/Public/FRIS_FloodZones_Prelim/MapServer/0/query`: failed live test: site returned an error

