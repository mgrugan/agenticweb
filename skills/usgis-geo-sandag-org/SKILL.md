# geo.sandag.org

Public records and map data published by geo.sandag.org in the United States: Fire Agencies, Healthcare Facilities, San Diego County.

- **Category:** government
- **Website:** https://geo.sandag.org/server/rest/services
- **API:** https://geo.sandag.org/server/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by geo.sandag.org

`government.usgis_geo_sandag_services.list` · `GET /services` · passed 3/3 live tests, ~82 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_geo_sandag_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Fire Agencies (geo.sandag.org)

`government.usgis_geo_sandag_top1.get` · `GET /services/Hosted/Fire_Agencies/FeatureServer/0/query` · passed 3/3 live tests, ~67 ms

These are the response boundaries for the fire agencies in San Diego County. The data is updated quarterly by Cal Fire and displayed through SanGIS.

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
  "action": "government.usgis_geo_sandag_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Healthcare Facilities, San Diego County (geo.sandag.org)

`government.usgis_geo_sandag_top2.get` · `GET /services/Hosted/Healthcare_Facilities/FeatureServer/0/query` · passed 3/3 live tests, ~92 ms

Point layer shows the healthcare facilities location within the County of San Diego. REST Service hosted by SANDAG.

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
  "action": "government.usgis_geo_sandag_top2.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://geo.sandag.org.

