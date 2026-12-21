# California CDTFA Sales Tax Rate Lookup

Official California sales and use tax rate for a street address or a map point, with the city, county and tax area code it falls in.

- **Category:** finance
- **Website:** https://services.maps.cdtfa.ca.gov/
- **API:** https://services.maps.cdtfa.ca.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### Sales tax rate for a California map point

`finance.us_cdtfa_sales_tax_r_sales_tax.get` · `GET /api/taxrate/GetRateByLngLat` · passed 3/3 live tests, ~516 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `longitude` | yes | number | `-121.4944` |
| `latitude` | yes | number | `38.5816` |

Example:

```json
{
  "action": "finance.us_cdtfa_sales_tax_r_sales_tax.get",
  "inputs": {
    "longitude": -121.4944,
    "latitude": 38.5816
  }
}
```

### Sales tax rate for a California street address

`finance.us_cdtfa_sales_tax_r_sales_tax.list` · `GET /api/taxrate/GetRateByAddress` · passed 3/3 live tests, ~2012 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `address` | yes | string | `"450 n st"` |
| `city` | yes | string | `"sacramento"` |
| `zip` | yes | string | `"95814"` |

Example:

```json
{
  "action": "finance.us_cdtfa_sales_tax_r_sales_tax.list",
  "inputs": {
    "address": "450 n st",
    "city": "sacramento",
    "zip": "95814"
  }
}
```

## Site map

Crawled 3 page(s) on https://services.maps.cdtfa.ca.gov.

