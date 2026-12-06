# OpenIBAN

Check that an IBAN bank account number is valid and, for supported countries, find the bank's name and BIC code.

- **Category:** finance
- **Website:** https://openiban.com/
- **API:** https://openiban.com
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Countries for which bank details can be looked up

`finance.openiban_iban.list` · `GET /countries` · passed 3/3 live tests, ~85 ms

Example:

```json
{
  "action": "finance.openiban_iban.list",
  "inputs": {}
}
```

### Validate an IBAN and look up its bank

`finance.openiban_iban.get` · `GET /validate/{iban}` · passed 3/3 live tests, ~133 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `iban` | yes | string | `"DE89370400440532013000"` |
| `getBIC` | yes | boolean | `true` |
| `validateBankCode` | yes | boolean | `true` |

Example:

```json
{
  "action": "finance.openiban_iban.get",
  "inputs": {
    "iban": "DE89370400440532013000",
    "getBIC": true,
    "validateBankCode": true
  }
}
```

## Site map

Crawled 3 page(s) on https://openiban.com.
Forms found: 2 (0 search).

