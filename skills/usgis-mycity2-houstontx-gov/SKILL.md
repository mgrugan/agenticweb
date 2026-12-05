# mycity2.houstontx.gov

Public records and map data published by mycity2.houstontx.gov in the United States: COH CITY LIMITS, COH Land Use, Houston 30-Day Crime [Not a Crime].

- **Category:** government
- **Website:** https://mycity2.houstontx.gov/gisweb02/rest/services
- **API:** https://mycity2.houstontx.gov/gisweb02/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by mycity2.houstontx.gov

`government.usgis_mycity2_housto_services.list` · `GET /services` · passed 3/3 live tests, ~45 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_mycity2_housto_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### COH CITY LIMITS (mycity2.houstontx.gov)

`government.usgis_mycity2_housto_top1.get` · `GET /services/HoustonMap/Administrative_Boundary/MapServer/0/query` · passed 3/3 live tests, ~332 ms

City of Houston City Limits Registered Feature Layer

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
  "action": "government.usgis_mycity2_housto_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### COH Land Use (mycity2.houstontx.gov)

`government.usgis_mycity2_housto_top2.get` · `GET /services/HoustonMap/Landuse/MapServer/0/query` · passed 3/3 live tests, ~3926 ms

City of Houston Land Use Registered Feature Layer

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
  "action": "government.usgis_mycity2_housto_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Houston 30-Day Crime [Not a Crime] (mycity2.houstontx.gov)

`government.usgis_mycity2_housto_top3.get` · `GET /services/HPD/NIBRS_Recent_Crime_Reports/FeatureServer/0/query` · passed 3/3 live tests, ~82 ms

Houston 30-Day Crime [Not a Crime], published by mycity2.houstontx.gov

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
  "action": "government.usgis_mycity2_housto_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://mycity2.houstontx.gov.

