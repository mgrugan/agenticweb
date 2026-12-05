# services.dwr.virginia.gov

Public records and map data published by services.dwr.virginia.gov in the United States: SWAP Master Map 2025 WFL1, DWR WMA Road Features, DWR Boating Access Locations.

- **Category:** government
- **Website:** https://services.dwr.virginia.gov/arcgis/rest/services
- **API:** https://services.dwr.virginia.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by services.dwr.virginia.gov

`government.usgis_services_dwr_v_services.list` · `GET /services` · passed 3/3 live tests, ~62 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_services_dwr_v_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### SWAP Master Map 2025 WFL1 (services.dwr.virginia.gov)

`government.usgis_services_dwr_v_top1.get` · `GET /services/WAPapp/SWAP_Master_Map_2025_WFL1/FeatureServer/1/query` · passed 3/3 live tests, ~2879 ms

SWAP Master Map 2025 WFL1, published by services.dwr.virginia.gov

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
  "action": "government.usgis_services_dwr_v_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### DWR WMA Road Features (services.dwr.virginia.gov)

`government.usgis_services_dwr_v_top2.get` · `GET /services/HUB_Layers/DWR_WMA_Road_Features/FeatureServer/0/query` · passed 3/3 live tests, ~906 ms

DWR WMA Road Features, published by services.dwr.virginia.gov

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
  "action": "government.usgis_services_dwr_v_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### DWR Boating Access Locations (services.dwr.virginia.gov)

`government.usgis_services_dwr_v_top3.get` · `GET /services/HUB_Layers/DWR_Boating_Access_Locations/FeatureServer/0/query` · passed 3/3 live tests, ~796 ms

DWR Boating Access Locations, published by services.dwr.virginia.gov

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
  "action": "government.usgis_services_dwr_v_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.dwr.virginia.gov.

