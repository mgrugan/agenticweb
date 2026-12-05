# EEA GIS

Public records and map data published by EEA GIS in the United States: MA gas leaks and school tax parcels updated nstar open WFL1, ej2020, Schools.

- **Category:** government
- **Website:** https://services5.arcgis.com/lWpwJ2MvpjCmjj94/arcgis/rest/services
- **API:** https://services5.arcgis.com/lWpwJ2MvpjCmjj94/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by EEA GIS

`government.usgis_eea_gis_lwpwj2_services.list` · `GET /services` · passed 3/3 live tests, ~450 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_eea_gis_lwpwj2_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### MA gas leaks and school tax parcels updated nstar open WFL1 (EEA GIS)

`government.usgis_eea_gis_lwpwj2_top1.get` · `GET /services/MA_gas_leaks_and_school_tax_parcels___updated_nstar_open_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~79 ms

Gas leaks and school tax parcels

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
  "action": "government.usgis_eea_gis_lwpwj2_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by EEA GIS

`government.usgis_eea_gis_lwpwj2_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~38 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"MA_gas_leaks_and_school_tax_parcels___updated_nstar_open_WFL1"` |
| `layer` | yes | integer | `0` |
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
  "action": "government.usgis_eea_gis_lwpwj2_rows.get",
  "inputs": {
    "service": "MA_gas_leaks_and_school_tax_parcels___updated_nstar_open_WFL1",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services5.arcgis.com.

## Not used

- `/services/ej2020/FeatureServer/0/query`: failed live test: site returned an error
- `/services/Schools/FeatureServer/0/query`: failed live test: site returned an error

