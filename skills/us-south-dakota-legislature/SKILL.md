# South Dakota Legislature

South Dakota legislative sessions, bills and members.

- **Category:** government
- **Website:** https://sdlegislature.gov/
- **API:** https://sdlegislature.gov
- **robots.txt:** 6 rules apply
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List legislative sessions

`government.us_south_dakota_legi_legislature.list` · `GET /api/Sessions` · passed 3/3 live tests, ~480 ms

Example:

```json
{
  "action": "government.us_south_dakota_legi_legislature.list",
  "inputs": {}
}
```

### List bills in a session

`government.us_south_dakota_legi_legislature.get` · `GET /api/Bills/Session/Light/{sessionId}` · passed 3/3 live tests, ~446 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `sessionId` | yes | string | `"70"` |

Example:

```json
{
  "action": "government.us_south_dakota_legi_legislature.get",
  "inputs": {
    "sessionId": "70"
  }
}
```

### List legislators in a session

`government.us_south_dakota_legi_legislature2.get` · `GET /api/SessionMembers/Session/{sessionId}` · passed 3/3 live tests, ~117 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `sessionId` | yes | string | `"70"` |

Example:

```json
{
  "action": "government.us_south_dakota_legi_legislature2.get",
  "inputs": {
    "sessionId": "70"
  }
}
```

## Site map

Crawled 1 page(s) on https://sdlegislature.gov.

