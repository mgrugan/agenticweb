# SEPTA GIS

Public records and map data published by SEPTA GIS in the United States: Regional Schools, PA House Districts 2022, Colleges and Universities.

- **Category:** government
- **Website:** https://services2.arcgis.com/9U43PSoL47wawX5S/arcgis/rest/services
- **API:** https://services2.arcgis.com/9U43PSoL47wawX5S/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by SEPTA GIS

`government.usgis_septa_gis_9u43_services.list` · `GET /services` · passed 3/3 live tests, ~692 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_septa_gis_9u43_services.list",
  "inputs": {
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services2.arcgis.com.

## Not used

- `/services/Schools/FeatureServer/0/query`: failed live test: site returned an error
- `/services/PA_House_Districts_2022/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Colleges_and_Universities/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

