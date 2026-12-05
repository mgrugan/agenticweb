# Lee County, Florida Parcels

Lee County (Fort Myers) property appraiser parcels: site address, taxing district, just, assessed and taxable value, land and building value and exemptions.

- **Category:** government
- **Website:** https://www.leepa.org/
- **API:** https://gismapserver.leegov.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find Lee County parcels

`government.us_lee_county_fl_par_property_tax.get` · `GET /gisserver910/rest/services/Layers/ParcelAddress/MapServer/0/query` · passed 3/3 live tests, ~155 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"STRAP='29432605000870170'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_lee_county_fl_par_property_tax.get",
  "inputs": {
    "where": "STRAP='29432605000870170'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.leepa.org.
Forms found: 3 (0 search).

