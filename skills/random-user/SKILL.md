# Random User Generator

Generate realistic made-up people (name, photo, email, address) for personas, mock-ups and demo data.

- **Category:** tools
- **Website:** https://randomuser.me/documentation
- **API:** https://randomuser.me
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Generate made-up people for mock-ups

`tools.random_user_personas.get` · `GET /api/` · passed 3/3 live tests, ~111 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `results` | no | integer |  |
| `nat` | no | string |  |
| `gender` | no | string |  |

Example:

```json
{
  "action": "tools.random_user_personas.get",
  "inputs": {}
}
```

## Site map

Crawled 3 page(s) on https://randomuser.me.

