# Philadelphia Open Data SQL

Run read-only SQL over the City of Philadelphia's open tables: property assessments and market values (opa_properties_public) and business licenses (business_licenses).

- **Category:** government
- **Website:** https://opendataphilly.org/
- **API:** https://phl.carto.com
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Run a SQL query over Philadelphia open data

`government.us_philadelphia_cart_sql.search` · `GET /api/v2/sql` · passed 3/3 live tests, ~509 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"SELECT parcel_number,location,owner_1,market_value,taxable_land,taxable_building,sale_date,sale_price FROM opa_properties_public WHERE zip_code='19103' LIMIT 3"` |

Example:

```json
{
  "action": "government.us_philadelphia_cart_sql.search",
  "inputs": {
    "q": "SELECT parcel_number,location,owner_1,market_value,taxable_land,taxable_building,sale_date,sale_price FROM opa_properties_public WHERE zip_code='19103' LIMIT 3"
  }
}
```

## Site map

Crawled 3 page(s) on https://opendataphilly.org.

