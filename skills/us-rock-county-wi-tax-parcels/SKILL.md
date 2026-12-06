# Rock County, Wisconsin Tax Parcels

Rock County tax parcels: owner, mailing address, acres, and land and improvement value by assessment class.

- **Category:** government
- **Website:** https://www.co.rock.wi.us/departments/land-information
- **API:** https://rockgis.co.rock.wi.us
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find Rock County tax parcels

`government.us_rock_county_wi_ta_property_tax.get` · `GET /rockpub/rest/services/TaxParcels/Tax_Parcel_Layer/FeatureServer/26/query` · passed 3/3 live tests, ~109 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"PARCEL_NUMBER='6-1-1'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_rock_county_wi_ta_property_tax.get",
  "inputs": {
    "where": "PARCEL_NUMBER='6-1-1'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 1 page(s) on https://www.co.rock.wi.us.

