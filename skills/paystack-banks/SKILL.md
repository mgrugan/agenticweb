# Paystack Bank List

Bank names and bank codes for Nigeria, Ghana, South Africa and Kenya, for setting up payee details.

- **Category:** finance
- **Website:** https://paystack.com/docs/api/miscellaneous/
- **API:** https://api.paystack.co
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Countries and currencies supported

`finance.paystack_banks_reference.get` · `GET /country` · passed 3/3 live tests, ~219 ms

Example:

```json
{
  "action": "finance.paystack_banks_reference.get",
  "inputs": {}
}
```

### List banks and bank codes of a country

`finance.paystack_banks_banks.get` · `GET /bank` · passed 3/3 live tests, ~180 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `country` | yes | string | `"ghana"` |

Example:

```json
{
  "action": "finance.paystack_banks_banks.get",
  "inputs": {
    "country": "ghana"
  }
}
```

## Site map

Crawled 1 page(s) on https://paystack.com.

