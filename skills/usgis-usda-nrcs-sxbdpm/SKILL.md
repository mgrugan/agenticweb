# USDA/NRCS

Public records and map data published by USDA/NRCS in the United States: Monarch Butterfly Initiative, Northern Bobwhite Initiative, Northern Bobwhite Pilot Project.

- **Category:** government
- **Website:** https://services.arcgis.com/SXbDpmb7xQkk44JV/arcgis/rest/services
- **API:** https://services.arcgis.com/SXbDpmb7xQkk44JV/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Monarch Butterfly Initiative (USDA/NRCS)

`government.usgis_usda_nrcs_sxbd_top1.get` · `GET /services/Monarch_Butterfly_Initiative/FeatureServer/6/query` · passed 3/3 live tests, ~50 ms

Monarch Butterfly (MOBU): The monarch butterfly is one of the most iconic butterflies in North America and is known in part for its annual multi-generational migration from overwintering sites in central Mexico and coastal California to as far north as Canada. Multiple critical population stressors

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
  "action": "government.usgis_usda_nrcs_sxbd_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Northern Bobwhite Initiative (USDA/NRCS)

`government.usgis_usda_nrcs_sxbd_top2.get` · `GET /services/Northern_Bobwhite_Initiative/FeatureServer/3/query` · passed 3/3 live tests, ~56 ms

The Northern Bobwhite Initiative is part of Working Lands for Wildlife. Under the NBPP, NRCS helps landowners and managers conserve, restore, and enhance working lands by managing for early successional habitat. Priorities for the effort are: Establishing field borders and buffer strips. Integrating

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
  "action": "government.usgis_usda_nrcs_sxbd_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Northern Bobwhite Pilot Project (USDA/NRCS)

`government.usgis_usda_nrcs_sxbd_top3.get` · `GET /services/Northern_Bobwhite_Pilot_Project/FeatureServer/0/query` · passed 3/3 live tests, ~57 ms

The NBPP is part of Working Lands for Wildlife. Under the NBPP, NRCS helps landowners and managers conserve, restore, and enhance working lands by managing for early successional habitat. Priorities for the effort are: Establishing field borders and buffer strips. Integrating native plants into cons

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
  "action": "government.usgis_usda_nrcs_sxbd_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by USDA/NRCS

`government.usgis_usda_nrcs_sxbd_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~5 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Monarch_Butterfly_Initiative"` |
| `layer` | yes | integer | `6` |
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
  "action": "government.usgis_usda_nrcs_sxbd_rows.get",
  "inputs": {
    "service": "Monarch_Butterfly_Initiative",
    "layer": 6,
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

- `/services`: failed live test: unstable response shape

