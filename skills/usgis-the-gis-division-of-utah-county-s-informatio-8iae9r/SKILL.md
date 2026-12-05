# The GIS Division of Utah County's Information Systems Department.

Public records and map data published by The GIS Division of Utah County's Information Systems Department. in the United States: FutureFuncClass, Future Func Class Update withoutLocal, Local Roads Update.

- **Category:** government
- **Website:** https://services7.arcgis.com/8iAE9RYcVCN6ZjpB/arcgis/rest/services
- **API:** https://services7.arcgis.com/8iAE9RYcVCN6ZjpB/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by The GIS Division of Utah County's Inf…

`government.usgis_the_gis_divisi_services.list` · `GET /services` · passed 3/3 live tests, ~214 ms

List the map data services published by The GIS Division of Utah County's Information Systems Department.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_the_gis_divisi_services.list",
  "inputs": {
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services7.arcgis.com.

## Not used

- `/services/FutureFuncClass/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Future_Func_Class_Update_withoutLocal/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Local_Roads_Update/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

