# cohealthmaps.dphe.state.co.us

Public records and map data published by cohealthmaps.dphe.state.co.us in the United States: CDEC Colorado Licensed Childcare Providers, CDHS LADDERS - Substance use disorder and mental health resources, Colorado EnviroScreen v1 BlockGroup (Deprecated).

- **Category:** government
- **Website:** https://www.cohealthmaps.dphe.state.co.us/arcgis/rest/services
- **API:** https://www.cohealthmaps.dphe.state.co.us/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by cohealthmaps.dphe.state.co.us

`government.usgis_cohealthmaps_d_services.list` · `GET /services` · passed 3/3 live tests, ~482 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_cohealthmaps_d_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### CDEC Colorado Licensed Childcare Providers (cohealthmaps.dphe.state.co.us)

`government.usgis_cohealthmaps_d_top1.get` · `GET /services/OPEN_DATA/cdphe_cdec_licensed_childcare_providers/MapServer/0/query` · passed 3/3 live tests, ~39 ms

This data set represents the known location of licensed Colorado Childcare Providers as provided to CDPHE by the Colorado Department of Early Childhood in December 2025.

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
  "action": "government.usgis_cohealthmaps_d_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### CDHS LADDERS - Substance use disorder and mental health resources (cohealthma…

`government.usgis_cohealthmaps_d_top2.get` · `GET /services/OPEN_DATA/cdphe_cdhs_colorado_ladders/MapServer/0/query` · passed 3/3 live tests, ~534 ms

Facilities included in the Colorado Department of Human Services LADDERS database - Substance use disorder and mental health service directory, Updated January 2026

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
  "action": "government.usgis_cohealthmaps_d_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Colorado EnviroScreen v1 BlockGroup (Deprecated) (cohealthmaps.dphe.state.co.us)

`government.usgis_cohealthmaps_d_top3.get` · `GET /services/ENVIROSCREEN/Colorado_EnviroScreen_v1/MapServer/0/query` · passed 3/3 live tests, ~586 ms

This dataset includes Colorado EnviroScreen data at the census block group (CBG) level from version 1 of the tool, published in June 2022. Variables include the EnviroScreen percentile score, the component percentile scores, underlying data indicators, and community classifications. Please note, the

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
  "action": "government.usgis_cohealthmaps_d_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://www.cohealthmaps.dphe.state.co.us.

