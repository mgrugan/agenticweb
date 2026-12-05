# FDACS-FNW

Public records and map data published by FDACS-FNW in the United States: The Emergency Food Assistance Program Sites, Persons Requiring Prior Notification of Pesticide Application.

- **Category:** government
- **Website:** https://gis.fdacs.gov/mapping/rest/services
- **API:** https://gis.fdacs.gov/mapping/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by FDACS-FNW

`government.usgis_gis_fdacs_services.list` · `GET /services` · passed 3/3 live tests, ~83 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_fdacs_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### The Emergency Food Assistance Program Sites (FDACS-FNW)

`government.usgis_gis_fdacs_top1.get` · `GET /services/FNW/FNW_TEFAPS/FeatureServer/0/query` · passed 3/3 live tests, ~2748 ms

The Emergency Food Assistance Program, (TEFAP) sites within the state of Florida.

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
  "action": "government.usgis_gis_fdacs_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Persons Requiring Prior Notification of Pesticide Application (FDACS-FNW)

`government.usgis_gis_fdacs_top2.get` · `GET /services/AES/AES_PERSONS_REQ_NOTIF/FeatureServer/0/query` · passed 3/3 live tests, ~119 ms

Division of Agricultural Environmental Services (AES) dataset that includes the approximate locations and buffers of chemically sensitive Florida citizens who have registered for prior notification before pesticide application.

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
  "action": "government.usgis_gis_fdacs_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.fdacs.gov.

