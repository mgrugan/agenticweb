# Pueblo County, Colorado Foreclosures and Parcels

Pueblo County public trustee foreclosures (borrower, lender, original note, unpaid principal, interest rate, sale date) and assessor parcels with assessed and actual values.

- **Category:** government
- **Website:** https://county.pueblo.org/
- **API:** https://maps.co.pueblo.co.us
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Foreclosure filings in a city

`government.us_pueblo_county_for_foreclosures.get` · `GET /outside/rest/services/Landbase/PuebloCounty_Foreclosures/MapServer/0/query` · passed 3/3 live tests, ~307 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"CITY='RYE'"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_pueblo_county_for_foreclosures.get",
  "inputs": {
    "where": "CITY='RYE'",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

### Find Pueblo County parcels

`government.us_pueblo_county_for_property_tax.get` · `GET /outside/rest/services/Landbase/PuebloCounty_Parcels/MapServer/1/query` · passed 3/3 live tests, ~75 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `where` | yes | string | `"ParcelNumb=1501227002"` |
| `outFields` | yes | string | `"*"` |
| `returnGeometry` | yes | string | `"false"` |
| `resultRecordCount` | yes | integer | `5` |
| `f` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.us_pueblo_county_for_property_tax.get",
  "inputs": {
    "where": "ParcelNumb=1501227002",
    "outFields": "*",
    "returnGeometry": "false",
    "resultRecordCount": 5,
    "f": "json"
  }
}
```

## Site map

Crawled 3 page(s) on https://county.pueblo.org.
Forms found: 12 (9 search).

