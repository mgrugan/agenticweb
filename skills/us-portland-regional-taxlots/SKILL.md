# Portland Regional Taxlots

Tax lots for the Portland, Oregon region: owner, site address, tax code, property class, three years of land, building and total market value, and sale price.

- **Category:** government
- **Website:** https://www.portlandmaps.com/development/
- **API:** https://www.portlandmaps.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find Portland-area taxlots

`government.us_portland_regional_property_tax.get` · `GET /arcgis/rest/services/Public/Taxlots/MapServer/0/query` · passed 3/3 live tests, ~265 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"RNO='R957280110'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_portland_regional_property_tax.get",
  "inputs": {
    "where": "RNO='R957280110'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 1 page(s) on https://www.portlandmaps.com.
OpenSearch: https://www.portlandmaps.com/opensearch.xml

