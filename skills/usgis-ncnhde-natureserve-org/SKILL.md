# ncnhde.natureserve.org

Public records and map data published by ncnhde.natureserve.org in the United States: NHP - Managed Areas (Map Service), NHP Natural Areas (Map Service).

- **Category:** government
- **Website:** https://ncnhde.natureserve.org/arcgis/rest/services
- **API:** https://ncnhde.natureserve.org/arcgis/rest
- **robots.txt:** 68 rules apply, crawl delay 10s
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by ncnhde.natureserve.org

`government.usgis_ncnhde_natures_services.list` · `GET /services` · passed 3/3 live tests, ~105 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_ncnhde_natures_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### NHP - Managed Areas (Map Service) (ncnhde.natureserve.org)

`government.usgis_ncnhde_natures_top1.get` · `GET /services/NC_Public/Managed_Areas/MapServer/0/query` · passed 3/3 live tests, ~206 ms

NHP - Managed Areas (Map Service), published by ncnhde.natureserve.org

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
  "action": "government.usgis_ncnhde_natures_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### NHP Natural Areas (Map Service) (ncnhde.natureserve.org)

`government.usgis_ncnhde_natures_top2.get` · `GET /services/NC_Public/Natural_Areas/MapServer/0/query` · passed 3/3 live tests, ~173 ms

NHP Natural Areas (Map Service), published by ncnhde.natureserve.org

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
  "action": "government.usgis_ncnhde_natures_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://ncnhde.natureserve.org.

