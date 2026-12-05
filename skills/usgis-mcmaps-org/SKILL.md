# mcmaps.org

Public records and map data published by mcmaps.org in the United States: County Boundary, Equity Focus Areas (EFAs), Soil Types.

- **Category:** government
- **Website:** https://mcmaps.org/server11/rest/services
- **API:** https://mcmaps.org/server11/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by mcmaps.org

`government.usgis_mcmaps_services.list` · `GET /services` · passed 3/3 live tests, ~113 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_mcmaps_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### County Boundary (mcmaps.org)

`government.usgis_mcmaps_top1.get` · `GET /services/Overlays/County_Boundary/FeatureServer/0/query` · passed 3/3 live tests, ~72 ms

The Montgomery County Boundary layer outlines Montgomery County, Maryland.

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
  "action": "government.usgis_mcmaps_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Equity Focus Areas (EFAs) (mcmaps.org)

`government.usgis_mcmaps_top2.get` · `GET /services/Overlays/MCAtlas_Boundaries/MapServer/0/query` · passed 3/3 live tests, ~75 ms

Equity Focus Areas (EFAs) are a model ouput used to identify marginalized populations in Montgomery County, Maryland.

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
  "action": "government.usgis_mcmaps_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Soil Types (mcmaps.org)

`government.usgis_mcmaps_top3.get` · `GET /services/Overlays/MCAtlas_Environmental_Features/MapServer/0/query` · passed 3/3 live tests, ~85 ms

Soil Types & Production Categories in Montgomery County, MD.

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
  "action": "government.usgis_mcmaps_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://mcmaps.org.

