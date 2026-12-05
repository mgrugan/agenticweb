# maps.fayetteville-ar.gov

Public records and map data published by maps.fayetteville-ar.gov in the United States: All Addresses (including non-deliverable), Existing Fayetteville Streets, Ward Employees.

- **Category:** government
- **Website:** https://maps.fayetteville-ar.gov/server/rest/services
- **API:** https://maps.fayetteville-ar.gov/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by maps.fayetteville-ar.gov

`government.usgis_maps_fayettevi_services.list` · `GET /services` · passed 3/3 live tests, ~765 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_fayettevi_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### All Addresses (including non-deliverable) (maps.fayetteville-ar.gov)

`government.usgis_maps_fayettevi_top1.get` · `GET /services/Public_Notification/MapServer/0/query` · passed 3/3 live tests, ~558 ms

All Addresses (including non-deliverable), published by maps.fayetteville-ar.gov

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
  "action": "government.usgis_maps_fayettevi_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Existing Fayetteville Streets (maps.fayetteville-ar.gov)

`government.usgis_maps_fayettevi_top2.get` · `GET /services/Master_Street_Plan/MapServer/1/query` · passed 3/3 live tests, ~1298 ms

Existing Fayetteville Streets, published by maps.fayetteville-ar.gov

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
  "action": "government.usgis_maps_fayettevi_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Ward Employees (maps.fayetteville-ar.gov)

`government.usgis_maps_fayettevi_top3.get` · `GET /services/Ward_Jobs_Map/MapServer/0/query` · passed 3/3 live tests, ~988 ms

This feature layer depicts employment by ward as self-reported on business license applications.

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
  "action": "government.usgis_maps_fayettevi_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps.fayetteville-ar.gov.

