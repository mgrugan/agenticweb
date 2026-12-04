# Codeforces

See upcoming and past programming contests and look up a competitor's rating, for coding clubs and competition training.

- **Category:** developer
- **Website:** https://codeforces.com/apiHelp
- **API:** https://codeforces.com
- **robots.txt:** 62 rules apply
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### List programming contests, newest first

`developer.codeforces_coding.get` · `GET /api/contest.list` · passed 3/3 live tests, ~201 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `gym` | no | boolean |  |

Example:

```json
{
  "action": "developer.codeforces_coding.get",
  "inputs": {}
}
```

### Get a competitor's rating and rank

`developer.codeforces_coding2.get` · `GET /api/user.info` · passed 3/3 live tests, ~188 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `handles` | yes | string | `"tourist"` |

Example:

```json
{
  "action": "developer.codeforces_coding2.get",
  "inputs": {
    "handles": "tourist"
  }
}
```

## Site map

Crawled 3 page(s) on https://codeforces.com.
Forms found: 5 (0 search).

