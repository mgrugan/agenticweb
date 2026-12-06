# Nashville Ownership Parcels

Metro Nashville parcels: owner, property address, tax district, land use, last sale price and appraised land and improvement value.

- **Category:** government
- **Website:** https://data.nashville.gov/
- **API:** https://maps.nashville.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find Nashville parcels

`government.us_nashville_ownersh_property_tax.get` · `GET /arcgis/rest/services/Cadastral/Parcels/MapServer/0/query` · passed 3/3 live tests, ~132 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"ParID=163"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_nashville_ownersh_property_tax.get",
  "inputs": {
    "where": "ParID=163",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.nashville.gov.

