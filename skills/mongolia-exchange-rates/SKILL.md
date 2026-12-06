# Mongolia Exchange Rates

The Bank of Mongolia's official tögrög exchange rates, through a community-run mirror.

- **Category:** finance
- **Website:** https://monxansh.appspot.com/
- **API:** https://monxansh.appspot.com
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Official rate of one or more currencies against the tögrög

`finance.mongolia_exchange_ra_fx.get` · `GET /xansh.json` · passed 3/3 live tests, ~21 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `currency` | yes | string | `"USD"` |

Example:

```json
{
  "action": "finance.mongolia_exchange_ra_fx.get",
  "inputs": {
    "currency": "USD"
  }
}
```

## Site map

Crawled 1 page(s) on https://monxansh.appspot.com.

