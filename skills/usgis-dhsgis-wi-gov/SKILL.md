# Wisconsin Department of Health Services

Public records and map data published by Wisconsin Department of Health Services in the United States: Wisconsin Hospitals, Wisconsin Pharmacy Naloxone Provider Locations, Wisconsin Trauma Centers.

- **Category:** government
- **Website:** https://dhsgis.wi.gov/server/rest/services
- **API:** https://dhsgis.wi.gov/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Wisconsin Department of Health Services

`government.usgis_dhsgis_wi_services.list` · `GET /services` · passed 3/3 live tests, ~36 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_dhsgis_wi_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Wisconsin Hospitals (Wisconsin Department of Health Services)

`government.usgis_dhsgis_wi_top1.get` · `GET /services/Hosted/Wisconsin_Hospitals/FeatureServer/1/query` · passed 3/3 live tests, ~97 ms

Geographic locations and attributes of general hospitals licensed by the state of Wisconsin.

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
  "action": "government.usgis_dhsgis_wi_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Wisconsin Pharmacy Naloxone Provider Locations (Wisconsin Department of Healt…

`government.usgis_dhsgis_wi_top2.get` · `GET /services/DHS_GIS/Services/MapServer/0/query` · passed 3/3 live tests, ~422 ms

This dataset contains locations and attributes of pharmacies providing Naloxone in the state of Wisconsin.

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
  "action": "government.usgis_dhsgis_wi_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Wisconsin Trauma Centers (Wisconsin Department of Health Services)

`government.usgis_dhsgis_wi_top3.get` · `GET /services/DHS_GIS/Facilities/MapServer/0/query` · passed 3/3 live tests, ~79 ms

This dataset contains locations and attributes of trauma centers licensed by the state of Wisconsin.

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
  "action": "government.usgis_dhsgis_wi_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://dhsgis.wi.gov.

