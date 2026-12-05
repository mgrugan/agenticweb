# NCTCOG Transportation

Public records and map data published by NCTCOG Transportation in the United States: Transit Accessibility Improvement Tool (Raw Data), Toll Gantries, Features.

- **Category:** government
- **Website:** https://geospatial.nctcog.org/map/rest/services
- **API:** https://geospatial.nctcog.org/map/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by NCTCOG Transportation

`government.usgis_geospatial_nct_services.list` · `GET /services` · passed 3/3 live tests, ~70 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_geospatial_nct_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Transit Accessibility Improvement Tool (Raw Data) (NCTCOG Transportation)

`government.usgis_geospatial_nct_top1.get` · `GET /services/Transportation/TAIT/MapServer/0/query` · passed 3/3 live tests, ~423 ms

Raw data associated with the NCTCOG Transit Accessibility Improvement Tool (TAIT). 2026 update, derived from 2020-2024 5-Year ACS estimates.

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
  "action": "government.usgis_geospatial_nct_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Toll Gantries (NCTCOG Transportation)

`government.usgis_geospatial_nct_top2.get` · `GET /services/Transportation/DFWMaps_Roadway/MapServer/0/query` · passed 3/3 live tests, ~936 ms

Depicts the location of toll collection equipment (or "gantries") in North Central Texas.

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
  "action": "government.usgis_geospatial_nct_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Features (NCTCOG Transportation)

`government.usgis_geospatial_nct_top3.get` · `GET /services/Features/Features/MapServer/0/query` · passed 3/3 live tests, ~380 ms

Mapping and Analysis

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
  "action": "government.usgis_geospatial_nct_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://geospatial.nctcog.org.

