# New Mexico Bureau of Geology and Mineral Resources

Public records and map data published by New Mexico Bureau of Geology and Mineral Resources in the United States: NM geology NMBGMR, SEB Geology NMBGMR, ceramic typology for map service.

- **Category:** government
- **Website:** https://services3.arcgis.com/g05tU9ut0nBgBAHs/arcgis/rest/services
- **API:** https://services3.arcgis.com/g05tU9ut0nBgBAHs/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by New Mexico Bureau of Geology and Mine…

`government.usgis_new_mexico_bur_services.list` · `GET /services` · passed 3/3 live tests, ~139 ms

List the map data services published by New Mexico Bureau of Geology and Mineral Resources

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_new_mexico_bur_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### NM geology NMBGMR (New Mexico Bureau of Geology and Mineral Resources)

`government.usgis_new_mexico_bur_top1.get` · `GET /services/NM_geology_NMBGMR/FeatureServer/0/query` · passed 3/3 live tests, ~105 ms

New Mexico Bureau of Geology and Mineral Resources, 2003, Geologic Map of New Mexico, 1:500,000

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
  "action": "government.usgis_new_mexico_bur_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### SEB Geology NMBGMR (New Mexico Bureau of Geology and Mineral Resources)

`government.usgis_new_mexico_bur_top2.get` · `GET /services/SEB_Geology_NMBGMR/FeatureServer/5/query` · passed 3/3 live tests, ~110 ms

Southern Espanola Basin Geology (NMBGMR OFR-531)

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
  "action": "government.usgis_new_mexico_bur_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Ceramic typology for map service (New Mexico Bureau of Geology and Mineral Re…

`government.usgis_new_mexico_bur_top3.get` · `GET /services/ceramic_typology_for_map_service/FeatureServer/0/query` · passed 3/3 live tests, ~98 ms

SW Ceramic traditions grouped by Culture range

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
  "action": "government.usgis_new_mexico_bur_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by New Mexico Bureau of Geology and Mi…

`government.usgis_new_mexico_bur_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~34 ms

Get rows from any data layer published by New Mexico Bureau of Geology and Mineral Resources

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"NM_geology_NMBGMR"` |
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
  "action": "government.usgis_new_mexico_bur_rows.get",
  "inputs": {
    "service": "NM_geology_NMBGMR",
    "layer": 0,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

