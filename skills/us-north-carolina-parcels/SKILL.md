# North Carolina Statewide Parcels

North Carolina parcels from all counties: owner, site address, land, improvement and total parcel value, last sale date and use.

- **Category:** government
- **Website:** https://www.nconemap.gov/pages/parcels
- **API:** https://services.nconemap.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find North Carolina parcels

`government.us_north_carolina_pa_property_tax.get` · `GET /secure/rest/services/NC1Map_Parcels/FeatureServer/1/query` · passed 3/3 live tests, ~1409 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"parno='5032-41-4749'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_north_carolina_pa_property_tax.get",
  "inputs": {
    "where": "parno='5032-41-4749'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 1 page(s) on https://www.nconemap.gov.

