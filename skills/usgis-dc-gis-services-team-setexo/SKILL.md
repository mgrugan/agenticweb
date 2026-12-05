# DC GIS Services Team

Public records and map data published by DC GIS Services Team in the United States: Parcels, Floodplain, Platted Not Built Roads.

- **Category:** government
- **Website:** https://services.arcgis.com/seTexOicoRXDvRsJ/arcgis/rest/services
- **API:** https://services.arcgis.com/seTexOicoRXDvRsJ/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by DC GIS Services Team

`government.usgis_dc_gis_service_services.list` · `GET /services` · passed 3/3 live tests, ~738 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_dc_gis_service_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Platted Not Built Roads (DC GIS Services Team)

`government.usgis_dc_gis_service_top3.get` · `GET /services/Transportation1/FeatureServer/0/query` · passed 3/3 live tests, ~781 ms

Transportation dataset feature layers.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"1=1"` |
| `outFields` | no | string |  |
| `orderByFields` | no | string |  |
| `returnGeometry` | yes | boolean | `false` |
| `resultRecordCount` | yes | integer | `5` |
| `resultOffset` | no | integer |  |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_dc_gis_service_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.arcgis.com.

## Not used

- `/services/Parcels_Enriched/FeatureServer/0/query`: failed live test: site returned an error
- `/services/FLOODPLAIN_GENERAL_View/FeatureServer/0/query`: failed live test: site returned an error
- `/services/{service}/FeatureServer/{layer}/query`: failed live test: site returned an error

