# Iowa Legislative Services Agency

Public records and map data published by Iowa Legislative Services Agency in the United States: Iowa Public School Buildings 2016.

- **Category:** government
- **Website:** https://gis.legis.iowa.gov/arcgis/rest/services
- **API:** https://gis.legis.iowa.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by Iowa Legislative Services Agency

`government.usgis_gis_legis_iowa_services.list` · `GET /services` · passed 3/3 live tests, ~74 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_legis_iowa_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Iowa Public School Buildings 2016 (Iowa Legislative Services Agency)

`government.usgis_gis_legis_iowa_top1.get` · `GET /services/ED/SchoolsFY16/MapServer/0/query` · passed 3/3 live tests, ~513 ms

Iowa Public School Buildings 2016, published by Iowa Legislative Services Agency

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
  "action": "government.usgis_gis_legis_iowa_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.legis.iowa.gov.

