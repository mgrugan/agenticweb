# mapservices.legis.wisconsin.gov

Public records and map data published by mapservices.legis.wisconsin.gov in the United States: WI Municipal Wards - Direct BAS service.

- **Category:** government
- **Website:** https://mapservices.legis.wisconsin.gov/arcgis/rest/services
- **API:** https://mapservices.legis.wisconsin.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by mapservices.legis.wisconsin.gov

`government.usgis_mapservices_le_services.list` · `GET /services` · passed 3/3 live tests, ~165 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_mapservices_le_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### WI Municipal Wards - Direct BAS service (mapservices.legis.wisconsin.gov)

`government.usgis_mapservices_le_top1.get` · `GET /services/BAS_Collection/BAS_Live_Collection_Wards/MapServer/0/query` · passed 3/3 live tests, ~160 ms

Live Wisconsin Municipal Wards collection. (Turn on when in active collection again.)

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
  "action": "government.usgis_mapservices_le_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://mapservices.legis.wisconsin.gov.

