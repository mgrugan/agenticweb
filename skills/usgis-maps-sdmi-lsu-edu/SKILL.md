# maps.sdmi.lsu.edu

Public records and map data published by maps.sdmi.lsu.edu in the United States: Supply Chain Airports, Supply Chain Ports.

- **Category:** government
- **Website:** https://maps.sdmi.lsu.edu/server/rest/services
- **API:** https://maps.sdmi.lsu.edu/server/rest
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by maps.sdmi.lsu.edu

`government.usgis_maps_sdmi_lsu_services.list` · `GET /services` · passed 3/3 live tests, ~62 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_maps_sdmi_lsu_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Supply Chain Airports (maps.sdmi.lsu.edu)

`government.usgis_maps_sdmi_lsu_top1.get` · `GET /services/Hosted/Supply_Chain_Airports/FeatureServer/0/query` · passed 3/3 live tests, ~67 ms

Supply Chain Airports, published by maps.sdmi.lsu.edu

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
  "action": "government.usgis_maps_sdmi_lsu_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Supply Chain Ports (maps.sdmi.lsu.edu)

`government.usgis_maps_sdmi_lsu_top2.get` · `GET /services/Hosted/Supply_Chain_Ports/FeatureServer/0/query` · passed 3/3 live tests, ~55 ms

Supply Chain Ports, published by maps.sdmi.lsu.edu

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
  "action": "government.usgis_maps_sdmi_lsu_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://maps.sdmi.lsu.edu.

