# d-portal Development Aid Activities

Explore international aid and development-finance projects published under the IATI standard: who funds what, in which country, and how much.

- **Category:** finance
- **Website:** https://d-portal.org/
- **API:** https://d-portal.org
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Aid projects in a recipient country

`finance.d_portal_aid_activit_aid.get` · `GET /q.json` · passed 3/3 live tests, ~147 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `from` | yes | string | `"act"` |
| `country_code` | yes | string | `"KE"` |
| `limit` | no | integer | `3` |

Example:

```json
{
  "action": "finance.d_portal_aid_activit_aid.get",
  "inputs": {
    "from": "act",
    "country_code": "KE",
    "limit": 3
  }
}
```

## Site map

Crawled 2 page(s) on https://d-portal.org.

