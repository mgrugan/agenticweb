# mdgeodata.md.gov

Public records and map data published by mdgeodata.md.gov in the United States: Maryland Physical Boundaries - County Boundaries (Generalized), Maryland County Boundary (Project Portal), Maryland Property/Parcel Boundaries.

- **Category:** government
- **Website:** https://mdgeodata.md.gov/imap/rest/services
- **API:** https://mdgeodata.md.gov/imap/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by mdgeodata.md.gov

`government.usgis_mdgeodata_md_services.list` · `GET /services` · passed 3/3 live tests, ~71 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_mdgeodata_md_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Maryland Physical Boundaries - County Boundaries (Generalized) (mdgeodata.md.…

`government.usgis_mdgeodata_md_top1.get` · `GET /services/Boundaries/MD_PhysicalBoundaries/FeatureServer/0/query` · passed 3/3 live tests, ~662 ms

Maryland Physical Boundaries - County Boundaries (Generalized)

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
  "action": "government.usgis_mdgeodata_md_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Maryland County Boundary (Project Portal) (mdgeodata.md.gov)

`government.usgis_mdgeodata_md_top2.get` · `GET /services/Boundaries/MD_PoliticalBoundaries/FeatureServer/0/query` · passed 3/3 live tests, ~380 ms

Maryland's County Boundary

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
  "action": "government.usgis_mdgeodata_md_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Maryland Property/Parcel Boundaries (mdgeodata.md.gov)

`government.usgis_mdgeodata_md_top3.get` · `GET /services/PlanningCadastre/MD_ParcelBoundaries/MapServer/0/query` · passed 3/3 live tests, ~537 ms

Maryland Property/Parcel Boundary Layer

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
  "action": "government.usgis_mdgeodata_md_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://mdgeodata.md.gov.

