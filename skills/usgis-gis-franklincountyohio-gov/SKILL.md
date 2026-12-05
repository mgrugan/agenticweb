# Franklin County Auditor

Public records and map data published by Franklin County Auditor in the United States: Parcel Boundaries, Creeks & Streams, Appraisal Neighborhoods.

- **Category:** government
- **Website:** https://gis.franklincountyohio.gov/hosting/rest/services
- **API:** https://gis.franklincountyohio.gov/hosting/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Franklin County Auditor

`government.usgis_gis_franklinco_services.list` · `GET /services` · passed 3/3 live tests, ~444 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_franklinco_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Parcel Boundaries (Franklin County Auditor)

`government.usgis_gis_franklinco_top1.get` · `GET /services/ParcelFeatures/Parcel_Features/MapServer/0/query` · passed 3/3 live tests, ~450 ms

Parcel boundaries and attributes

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
  "action": "government.usgis_gis_franklinco_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Creeks & Streams (Franklin County Auditor)

`government.usgis_gis_franklinco_top2.get` · `GET /services/BaseMap/Reference_Data/MapServer/0/query` · passed 3/3 live tests, ~589 ms

Creeks & Streams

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
  "action": "government.usgis_gis_franklinco_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Appraisal Neighborhoods (Franklin County Auditor)

`government.usgis_gis_franklinco_top3.get` · `GET /services/RealEstate/Assessment_Information/MapServer/0/query` · passed 3/3 live tests, ~73 ms

Delineated appraisal neighborhood boundaries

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
  "action": "government.usgis_gis_franklinco_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.franklincountyohio.gov.

