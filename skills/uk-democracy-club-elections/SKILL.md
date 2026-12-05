# Democracy Club Elections (UK)

Every UK election by date and type, from parish councils to general elections.

- **Category:** government
- **Website:** https://elections.democracyclub.org.uk/api/
- **API:** https://elections.democracyclub.org.uk
- **robots.txt:** 8 rules apply
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List UK elections

`government.uk_democracy_club_el_elections.list` · `GET /api/elections/` · passed 3/3 live tests, ~292 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `limit` | no | integer | `5` |
| `offset` | no | integer |  |
| `current` | no | boolean |  |

Example:

```json
{
  "action": "government.uk_democracy_club_el_elections.list",
  "inputs": {
    "limit": 5
  }
}
```

## Site map

Crawled 1 page(s) on https://elections.democracyclub.org.uk.

