# USGS and LA DOTD

Public records and map data published by USGS and LA DOTD in the United States: RESTORE Stressors 100sqkm WFL1, Lower Ouachita Discovery Base, CC site map WFL1.

- **Category:** government
- **Website:** https://services5.arcgis.com/u5yHfzprqJwnv49V/arcgis/rest/services
- **API:** https://services5.arcgis.com/u5yHfzprqJwnv49V/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by USGS and LA DOTD

`government.usgis_usgs_and_la_do_services.list` · `GET /services` · passed 3/3 live tests, ~363 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_usgs_and_la_do_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### RESTORE Stressors 100sqkm WFL1 (USGS and LA DOTD)

`government.usgis_usgs_and_la_do_top1.get` · `GET /services/RESTORE_Stressors_100sqkm_WFL1/FeatureServer/0/query` · passed 3/3 live tests, ~189 ms

The map catalogues the presence or absence of stressor variables identified through collaboration with RESTORE Council members.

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
  "action": "government.usgis_usgs_and_la_do_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Lower Ouachita Discovery Base (USGS and LA DOTD)

`government.usgis_usgs_and_la_do_top2.get` · `GET /services/Lower_Ouachita_Discovery_Base/FeatureServer/17/query` · passed 3/3 live tests, ~116 ms

Web map designed to facilitate FEMA Discovery in the Lower Ouachita watershed in northeast Louisiana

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
  "action": "government.usgis_usgs_and_la_do_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CC site map WFL1 (USGS and LA DOTD)

`government.usgis_usgs_and_la_do_top3.get` · `GET /services/CC_site_map_WFL1/FeatureServer/1/query` · passed 3/3 live tests, ~136 ms

2023 MP23 Coastwide Map - adapted from ArcPro Map used for CC site selection. Uses CRMS, Master plan project, T027 site, MB decomp sites, and %SAV cover sites.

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
  "action": "government.usgis_usgs_and_la_do_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by USGS and LA DOTD

`government.usgis_usgs_and_la_do_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~37 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"RESTORE_Stressors_100sqkm_WFL1"` |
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
  "action": "government.usgis_usgs_and_la_do_rows.get",
  "inputs": {
    "service": "RESTORE_Stressors_100sqkm_WFL1",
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

