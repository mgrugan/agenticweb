# TheSportsDB

Sports teams and recent results across football, basketball, hockey and more (free public test key 123).

- **Category:** sport
- **Website:** https://www.thesportsdb.com/free_sports_api
- **API:** https://www.thesportsdb.com
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find a sports team

`sport.thesportsdb_teams_teams.get` · `GET /api/v1/json/123/searchteams.php` · passed 3/3 live tests, ~71 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `t` | yes | string | `"Arsenal"` |

Example:

```json
{
  "action": "sport.thesportsdb_teams_teams.get",
  "inputs": {
    "t": "Arsenal"
  }
}
```

### A team's most recent results

`sport.thesportsdb_teams_results.get` · `GET /api/v1/json/123/eventslast.php` · passed 3/3 live tests, ~254 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `id` | yes | string | `"133604"` |

Example:

```json
{
  "action": "sport.thesportsdb_teams_results.get",
  "inputs": {
    "id": "133604"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.thesportsdb.com.
Forms found: 4 (4 search).
Publishes llms.txt.

