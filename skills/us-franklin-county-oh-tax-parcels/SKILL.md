# Franklin County, Ohio Auditor Parcels

Franklin County (Columbus) auditor parcel records: owner, site address, tax district, class, last sale date and price, homestead and rental flags.

- **Category:** government
- **Website:** https://www.franklincountyauditor.com/
- **API:** https://gis.franklincountyohio.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find Franklin County tax parcels

`government.us_franklin_county_o_property_tax.get` · `GET /hosting/rest/services/ParcelFeatures/Parcel_Features/MapServer/0/query` · passed 3/3 live tests, ~541 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"PARCELID='232-000007'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_franklin_county_o_property_tax.get",
  "inputs": {
    "where": "PARCELID='232-000007'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 0 page(s) on https://www.franklincountyauditor.com.

