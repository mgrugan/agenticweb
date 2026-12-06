# UN OCHA Financial Tracking Service

Track humanitarian funding worldwide: how much donors gave in a year, to which organisations and crises, and the response plans being funded.

- **Category:** finance
- **Website:** https://api.hpc.tools/docs/v1/
- **API:** https://api.hpc.tools
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Humanitarian funding totals and flows for a year

`finance.un_ocha_financial_tr_funding.get` · `GET /v1/public/fts/flow` · passed 3/3 live tests, ~243 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `year` | yes | integer | `2024` |
| `limit` | no | integer | `5` |

Example:

```json
{
  "action": "finance.un_ocha_financial_tr_funding.get",
  "inputs": {
    "year": 2024,
    "limit": 5
  }
}
```

### Humanitarian response plans and appeals for a year

`finance.un_ocha_financial_tr_funding2.get` · `GET /v1/public/plan/year/{year}` · passed 3/3 live tests, ~312 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `year` | yes | integer | `2024` |

Example:

```json
{
  "action": "finance.un_ocha_financial_tr_funding2.get",
  "inputs": {
    "year": 2024
  }
}
```

## Site map

Crawled 1 page(s) on https://api.hpc.tools.

