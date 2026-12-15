# Open Currency

Free daily exchange rates for over 200 currencies, including cryptocurrencies and metals, for today or a past date.

- **Category:** finance
- **Website:** https://github.com/fawazahmed0/exchange-api
- **API:** https://cdn.jsdelivr.net
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### List of currencies and their names

`finance.currency_api_jsdeliv_fx.get` · `GET /npm/@fawazahmed0/currency-api@{date}/v1/currencies.json` · passed 3/3 live tests, ~129 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `date` | yes | string | `"latest"` |

Example:

```json
{
  "action": "finance.currency_api_jsdeliv_fx.get",
  "inputs": {
    "date": "latest"
  }
}
```

### Exchange rates for a base currency

`finance.currency_api_jsdeliv_fx2.get` · `GET /npm/@fawazahmed0/currency-api@{date}/v1/currencies/{base}.json` · passed 3/3 live tests, ~131 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `date` | yes | string | `"latest"` |
| `base` | yes | string | `"usd"` |

Example:

```json
{
  "action": "finance.currency_api_jsdeliv_fx2.get",
  "inputs": {
    "date": "latest",
    "base": "usd"
  }
}
```

## Site map

Crawled 3 page(s) on https://github.com.
Forms found: 3 (0 search).
OpenSearch: https://github.com/opensearch.xml
Publishes llms.txt.

