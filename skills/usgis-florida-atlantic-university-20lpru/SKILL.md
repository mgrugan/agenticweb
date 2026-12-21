# Florida Atlantic University

Public records and map data published by Florida Atlantic University in the United States: IRL Council Defined Communities RFP#2025-05, Resilient Florida Grant Program - All Grants, Waterbody Boundaries for GeoCollaborate Instance 4.

- **Category:** government
- **Website:** https://services3.arcgis.com/20LPrUmrihLYQdGA/arcgis/rest/services
- **API:** https://services3.arcgis.com/20LPrUmrihLYQdGA/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Florida Atlantic University

`government.usgis_florida_atlant_services.list` · `GET /services` · passed 3/3 live tests, ~107 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_florida_atlant_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### IRL Council Defined Communities RFP#2025-05 (Florida Atlantic University)

`government.usgis_florida_atlant_top1.get` · `GET /services/Priority_Communities_04132023/FeatureServer/24/query` · passed 3/3 live tests, ~170 ms

Census blocks within the IRLNEP boundary are identified as priority communities under POTUS Justice 40, Florida's Rural Economic Development Initiative (REDI), Title I Schools, and EPA EJ Tool 2.0 .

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
  "action": "government.usgis_florida_atlant_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Resilient Florida Grant Program - All Grants (Florida Atlantic University)

`government.usgis_florida_atlant_top2.get` · `GET /services/Resilient_Florida_Grant_Program___All_Grants_1fcd2/FeatureServer/64/query` · passed 3/3 live tests, ~88 ms

Location of all grants awarded by the Resilient Florida Program to date.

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
  "action": "government.usgis_florida_atlant_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Waterbody Boundaries for GeoCollaborate Instance 4 (Florida Atlantic University)

`government.usgis_florida_atlant_top3.get` · `GET /services/Waterbody_Boundaries_for_GeoCollaborate_Instance_4/FeatureServer/0/query` · passed 3/3 live tests, ~77 ms

Waterbody boundaries for Tampa Bay Estuary Program, Indian River Lagoon National Estuary Program, Doctor's Lake under the St. Johns River Water Management District, and Lake Okeechobee under South Florida Water Management District.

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
  "action": "government.usgis_florida_atlant_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Get rows from any data layer published by Florida Atlantic University

`government.usgis_florida_atlant_rows.get` · `GET /services/{service}/FeatureServer/{layer}/query` · passed 3/3 live tests, ~6 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `service` | yes | string | `"Priority_Communities_04132023"` |
| `layer` | yes | integer | `24` |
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
  "action": "government.usgis_florida_atlant_rows.get",
  "inputs": {
    "service": "Priority_Communities_04132023",
    "layer": 24,
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services3.arcgis.com.

