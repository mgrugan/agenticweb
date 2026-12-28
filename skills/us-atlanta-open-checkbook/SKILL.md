# City of Atlanta Open Checkbook

City of Atlanta payments to vendors and purchase orders: who was paid, how much, from which fund and department.

- **Category:** government
- **Website:** https://atlanta.data.socrata.com/
- **API:** https://atlanta.data.socrata.com
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Payments to a vendor

`government.us_atlanta_open_chec_payments.get` · `GET /resource/jmke-icfi.json` · passed 3/3 live tests, ~1439 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `vendor_name` | yes | string | `"GEORGIA INDUSTRIAL PRODUCTS, INC"` |

Example:

```json
{
  "action": "government.us_atlanta_open_chec_payments.get",
  "inputs": {
    "vendor_name": "GEORGIA INDUSTRIAL PRODUCTS, INC"
  }
}
```

### Purchase order lines for a supplier

`government.us_atlanta_open_chec_procurement.get` · `GET /resource/2btc-kzrd.json` · passed 3/3 live tests, ~520 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `supplier` | yes | string | `"Active Network LLC"` |

Example:

```json
{
  "action": "government.us_atlanta_open_chec_procurement.get",
  "inputs": {
    "supplier": "Active Network LLC"
  }
}
```

## Site map

Crawled 2 page(s) on https://atlanta.data.socrata.com.
Forms found: 4 (4 search).
OpenSearch: https://atlanta.data.socrata.com/opensearch.xml

