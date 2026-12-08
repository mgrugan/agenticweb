# MFAPI India Mutual Funds

Net asset values (NAV) of Indian mutual fund schemes, latest and historical, with a search by fund name.

- **Category:** finance
- **Website:** https://www.mfapi.in/
- **API:** https://api.mfapi.in
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search mutual fund schemes by name

`finance.mfapi_india_funds_funds.search` · `GET /mf/search` · passed 3/3 live tests, ~310 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"nifty"` |

Example:

```json
{
  "action": "finance.mfapi_india_funds_funds.search",
  "inputs": {
    "q": "nifty"
  }
}
```

### Latest NAV of a scheme

`finance.mfapi_india_funds_funds.get` · `GET /mf/{code}/latest` · passed 3/3 live tests, ~276 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `code` | yes | integer | `120503` |

Example:

```json
{
  "action": "finance.mfapi_india_funds_funds.get",
  "inputs": {
    "code": 120503
  }
}
```

### Full NAV history of a scheme

`finance.mfapi_india_funds_funds2.get` · `GET /mf/{code}` · passed 3/3 live tests, ~447 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `code` | yes | integer | `120503` |

Example:

```json
{
  "action": "finance.mfapi_india_funds_funds2.get",
  "inputs": {
    "code": 120503
  }
}
```

## Site map

Crawled 2 page(s) on https://www.mfapi.in.

