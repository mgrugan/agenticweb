# CPSC Product Recalls

Search official US consumer product recalls by product name or company to check a brand's or a product category's safety record.

- **Category:** shopping
- **Website:** https://www.cpsc.gov/Recalls/CPSC-Recalls-Application-Program-Interface-API-Information
- **API:** https://www.saferproducts.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Recalls matching a product name since a date

`shopping.cpsc_product_recalls_recalls.get` · `GET /RestWebServices/Recall` · passed 3/3 live tests, ~227 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `format` | yes | string | `"json"` |
| `ProductName` | yes | string | `"stroller"` |
| `RecallDateStart` | no | string |  |
| `RecallTitle` | no | string |  |

Example:

```json
{
  "action": "shopping.cpsc_product_recalls_recalls.get",
  "inputs": {
    "format": "json",
    "ProductName": "stroller"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.cpsc.gov.
Forms found: 6 (3 search).

