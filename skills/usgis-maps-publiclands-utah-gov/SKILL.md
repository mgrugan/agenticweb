# PLPCO

Public records and map data published by PLPCO in the United States: Utah RS2477 Right-of-way, Utah County Boundaries, Labyrinth Gemini TMP Final Decision.

- **Category:** government
- **Website:** https://maps.publiclands.utah.gov/server/rest/services
- **API:** https://maps.publiclands.utah.gov/server/rest
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by PLPCO

`government.usgis_maps_publiclan_services.list` · `GET /services` · passed 3/3 live tests, ~692 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_publiclan_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Utah RS2477 Right-of-way (PLPCO)

`government.usgis_maps_publiclan_top1.get` · `GET /services/Hosted/Utah_RS2477_Road_Generalized_External/FeatureServer/0/query` · passed 3/3 live tests, ~86 ms

External Public Use. AUTHORITATIVE Source for Utah's RS2477 Roads. Managed by the Public Lands Policy Coordinating Office (PLPCO). Claimed RS2477 Roads within the State of Utah. All rights reserved.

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
  "action": "government.usgis_maps_publiclan_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Utah County Boundaries (PLPCO)

`government.usgis_maps_publiclan_top2.get` · `GET /services/Hosted/Utah_County_Boundaries/FeatureServer/0/query` · passed 3/3 live tests, ~72 ms

Utah County boundaries (with proper names)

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
  "action": "government.usgis_maps_publiclan_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Labyrinth Gemini TMP Final Decision (PLPCO)

`government.usgis_maps_publiclan_top3.get` · `GET /services/Hosted/Labyrinth_Gemini_TMP_Final_Decision/FeatureServer/0/query` · passed 3/3 live tests, ~227 ms

GIS dataset component of TMP decision making.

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
  "action": "government.usgis_maps_publiclan_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps.publiclands.utah.gov.

