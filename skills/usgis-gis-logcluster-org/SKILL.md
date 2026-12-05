# gis.logcluster.org

Public records and map data published by gis.logcluster.org in the United States: glc wld trs bridges public, Ports.

- **Category:** government
- **Website:** https://gis.logcluster.org/server/rest/services
- **API:** https://gis.logcluster.org/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.logcluster.org

`government.usgis_gis_logcluster_services.list` · `GET /services` · passed 3/3 live tests, ~131 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_logcluster_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Glc wld trs bridges public (gis.logcluster.org)

`government.usgis_gis_logcluster_top1.get` · `GET /services/LogIE/wld_trs_bridges_b_w_viewer/FeatureServer/0/query` · passed 3/3 live tests, ~161 ms

glc wld trs bridges public, published by gis.logcluster.org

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
  "action": "government.usgis_gis_logcluster_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Ports (gis.logcluster.org)

`government.usgis_gis_logcluster_top2.get` · `GET /services/LogIE/wld_trs_ports_b_w/MapServer/0/query` · passed 3/3 live tests, ~144 ms

Ports, published by gis.logcluster.org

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
  "action": "government.usgis_gis_logcluster_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.logcluster.org.

