# Manatee County GIS

Public records and map data published by Manatee County GIS in the United States: Future Development Boundary.

- **Category:** government
- **Website:** https://www.mymanatee.org/gisits/rest/services
- **API:** https://www.mymanatee.org/gisits/rest
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Manatee County GIS

`government.usgis_mymanatee_services.list` · `GET /services` · passed 3/3 live tests, ~171 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_mymanatee_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Future Development Boundary (Manatee County GIS)

`government.usgis_mymanatee_top1.get` · `GET /services/opendata/Planning/FeatureServer/0/query` · passed 3/3 live tests, ~209 ms

Future Development Boundary, published by Manatee County GIS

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
  "action": "government.usgis_mymanatee_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://www.mymanatee.org.

