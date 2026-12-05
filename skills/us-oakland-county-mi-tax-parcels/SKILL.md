# Oakland County, Michigan Tax Parcels

Oakland County tax parcels: owner, site address, tax unit, class code, assessed value and taxable value.

- **Category:** government
- **Website:** https://accessoakland.oakgov.com/
- **API:** https://gisservices.oakgov.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find Oakland County tax parcels

`government.us_oakland_county_mi_property_tax.get` · `GET /arcgis/rest/services/Enterprise/EnterpriseOpenParcelDataMapService/MapServer/1/query` · passed 3/3 live tests, ~2246 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"PIN='2536483012'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_oakland_county_mi_property_tax.get",
  "inputs": {
    "where": "PIN='2536483012'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 1 page(s) on https://accessoakland.oakgov.com.

