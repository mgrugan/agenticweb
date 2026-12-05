# gis.oneidacountywi.gov

Public records and map data published by gis.oneidacountywi.gov in the United States: Highway Data Feature Layer.

- **Category:** government
- **Website:** https://gis.oneidacountywi.gov/arcgis/rest/services
- **API:** https://gis.oneidacountywi.gov/arcgis/rest
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the map data services published by gis.oneidacountywi.gov

`government.usgis_gis_oneidacoun_services.list` · `GET /services` · passed 3/3 live tests, ~708 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.usgis_gis_oneidacoun_services.list",
  "inputs": {
    "f": "json"
  }
}
```

### Highway Data Feature Layer (gis.oneidacountywi.gov)

`government.usgis_gis_oneidacoun_top1.get` · `GET /services/Highway/OneidaHighway/FeatureServer/0/query` · passed 3/3 live tests, ~116 ms

Oneida Highway data collection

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
  "action": "government.usgis_gis_oneidacoun_top1.get",
  "inputs": {
    "where": "1=1",
    "returnGeometry": false,
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://gis.oneidacountywi.gov.

