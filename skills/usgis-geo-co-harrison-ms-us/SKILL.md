# geo.co.harrison.ms.us

Public records and map data published by geo.co.harrison.ms.us in the United States: Harrison County Zoning, Harrison County Subdivisions.

- **Category:** government
- **Website:** https://geo.co.harrison.ms.us/server/rest/services
- **API:** https://geo.co.harrison.ms.us/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by geo.co.harrison.ms.us

`government.usgis_geo_harrison_m_services.list` · `GET /services` · passed 3/3 live tests, ~265 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_geo_harrison_m_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Harrison County Zoning (geo.co.harrison.ms.us)

`government.usgis_geo_harrison_m_top1.get` · `GET /services/AGO/HarrisonCounty_Zoning/FeatureServer/0/query` · passed 3/3 live tests, ~133 ms

Zoning Map of Harrison County, Mississippi as currently amended. This is NOT the "Official Zoning Map of Harrison County." For official zoning determinations call (228) 831-3367.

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
  "action": "government.usgis_geo_harrison_m_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Harrison County Subdivisions (geo.co.harrison.ms.us)

`government.usgis_geo_harrison_m_top2.get` · `GET /services/AGO/HarrisonCounty_Subdivisions/FeatureServer/0/query` · passed 3/3 live tests, ~715 ms

Harrison County Subdivisions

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
  "action": "government.usgis_geo_harrison_m_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://geo.co.harrison.ms.us.

