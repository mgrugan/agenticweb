# Maricopa County Assessor Parcels

Maricopa County (Phoenix) assessor parcels: owner, mailing and physical address, deed number and date, last sale date and price.

- **Category:** government
- **Website:** https://mcassessor.maricopa.gov/
- **API:** https://gis.mcassessor.maricopa.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find Maricopa County parcels

`government.us_maricopa_county_a_property_tax.get` · `GET /arcgis/rest/services/Parcels/MapServer/0/query` · passed 3/3 live tests, ~97 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"APN='10101001C'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_maricopa_county_a_property_tax.get",
  "inputs": {
    "where": "APN='10101001C'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 3 page(s) on https://mcassessor.maricopa.gov.
Forms found: 2 (2 search).

