# Currency API (pages.dev)

Daily exchange rates for 200+ currencies, crypto and metals against any base such as the US dollar. Free community data set, updated daily.

- **Category:** finance
- **Website:** https://github.com/fawazahmed0/exchange-api
- **API:** https://latest.currency-api.pages.dev
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest rates for a base currency

`finance.currency_api_pages_u_fx.get` · `GET /v1/currencies/{base}.json` · passed 3/3 live tests, ~25 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `base` | yes | string | `"usd"` |

Example:

```json
{
  "action": "finance.currency_api_pages_u_fx.get",
  "inputs": {
    "base": "usd"
  }
}
```

## Site map

Crawled 3 page(s) on https://github.com.
Forms found: 3 (0 search).
OpenSearch: https://github.com/opensearch.xml
Publishes llms.txt.

