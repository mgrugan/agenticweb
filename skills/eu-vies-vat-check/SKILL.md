# EU VIES VAT Number Check

Check whether an EU company's VAT number is valid and see the registered name and address, using the European Commission's official VIES service.

- **Category:** business
- **Website:** https://ec.europa.eu/taxation_customs/vies/#/technical-information
- **API:** https://ec.europa.eu
- **robots.txt:** 203 rules apply
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Which countries' VAT databases are available right now

`business.eu_vies_vat_check_vat.list` · `GET /taxation_customs/vies/rest-api/check-status` · passed 3/3 live tests, ~2231 ms

Example:

```json
{
  "action": "business.eu_vies_vat_check_vat.list",
  "inputs": {}
}
```

### Validate an EU VAT number

`business.eu_vies_vat_check_vat.get` · `GET /taxation_customs/vies/rest-api/ms/{country}/vat/{number}` · passed 3/3 live tests, ~4359 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `country` | yes | string | `"IE"` |
| `number` | yes | string | `"6388047V"` |

Example:

```json
{
  "action": "business.eu_vies_vat_check_vat.get",
  "inputs": {
    "country": "IE",
    "number": "6388047V"
  }
}
```

## Site map

Crawled 1 page(s) on https://ec.europa.eu.

