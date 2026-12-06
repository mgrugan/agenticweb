# Nebraska Statewide Parcels

Nebraska statewide parcels: situs address, legal description, total assessed value split into land, improvements and agricultural land, and classification.

- **Category:** government
- **Website:** https://www.nebraskamap.gov/
- **API:** https://gis.ne.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find Nebraska parcels

`government.us_nebraska_statewid_property_tax.get` · `GET /enterprise/rest/services/StatewideParcelsExternal/FeatureServer/0/query` · passed 3/3 live tests, ~158 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"Parcel_ID='880035497'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_nebraska_statewid_property_tax.get",
  "inputs": {
    "where": "Parcel_ID='880035497'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 1 page(s) on https://www.nebraskamap.gov.

