# Lane County, Oregon Property Sales

Lane County (Eugene) property sales from the last three years: city, account, map and lot, deed type, property class and price.

- **Category:** government
- **Website:** https://www.lanecounty.org/
- **API:** https://lcmaps.lanecounty.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Recent sales in a Lane County city

`government.us_lane_county_or_pr_property_sales.get` · `GET /arcgis/rest/services/AT/AddressParcelSales/MapServer/1/query` · passed 3/3 live tests, ~118 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"SalesLayerCityJoin_names='JUNCTION CITY'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_lane_county_or_pr_property_sales.get",
  "inputs": {
    "where": "SalesLayerCityJoin_names='JUNCTION CITY'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.lanecounty.org.
Forms found: 2 (0 search).

