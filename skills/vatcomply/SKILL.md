# VATcomply

Free helper for cross-border invoicing: validate an EU VAT number and look up country and currency reference details.

- **Category:** business
- **Website:** https://www.vatcomply.com/documentation
- **API:** https://api.vatcomply.com
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Countries with ISO codes, currency, dialling code and region

`business.vatcomply_reference.list` · `GET /countries` · passed 3/3 live tests, ~230 ms

Example:

```json
{
  "action": "business.vatcomply_reference.list",
  "inputs": {}
}
```

### Currencies with ISO codes, symbols, decimal places and where they are used

`business.vatcomply_reference2.list` · `GET /currencies` · passed 3/3 live tests, ~106 ms

Example:

```json
{
  "action": "business.vatcomply_reference2.list",
  "inputs": {}
}
```

### Validate an EU VAT number and get the company name and address

`business.vatcomply_vat.get` · `GET /vat` · passed 3/3 live tests, ~173 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `vat_number` | yes | string | `"IE6388047V"` |

Example:

```json
{
  "action": "business.vatcomply_vat.get",
  "inputs": {
    "vat_number": "IE6388047V"
  }
}
```

## Site map

Crawled 1 page(s) on https://www.vatcomply.com.

