# services.co.schuylkill.pa.us

Public records and map data published by services.co.schuylkill.pa.us in the United States: Wetlands, Watersheds, Catchment Areas.

- **Category:** government
- **Website:** https://services.co.schuylkill.pa.us/arcgis/rest/services
- **API:** https://services.co.schuylkill.pa.us/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by services.co.schuylkill.pa.us

`government.usgis_services_schuy_services.list` · `GET /services` · passed 3/3 live tests, ~474 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_services_schuy_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Wetlands (services.co.schuylkill.pa.us)

`government.usgis_services_schuy_top1.get` · `GET /services/Hosted/Wetlands/FeatureServer/0/query` · passed 3/3 live tests, ~445 ms

Wetlands, published by services.co.schuylkill.pa.us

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
  "action": "government.usgis_services_schuy_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Watersheds (services.co.schuylkill.pa.us)

`government.usgis_services_schuy_top2.get` · `GET /services/Hosted/Watersheds/FeatureServer/0/query` · passed 3/3 live tests, ~41 ms

Watersheds, published by services.co.schuylkill.pa.us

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
  "action": "government.usgis_services_schuy_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Catchment Areas (services.co.schuylkill.pa.us)

`government.usgis_services_schuy_top3.get` · `GET /services/Hosted/Catchment_Areas/FeatureServer/0/query` · passed 3/3 live tests, ~370 ms

Catchment Areas, published by services.co.schuylkill.pa.us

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
  "action": "government.usgis_services_schuy_top3.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://services.co.schuylkill.pa.us.

