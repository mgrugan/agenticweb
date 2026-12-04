# FediDB Fediverse Statistics

Compare the size of decentralised social networks such as Mastodon, Lemmy and Pixelfed: how many users, monthly active users and servers each one has.

- **Category:** social
- **Website:** https://fedidb.org/docs/api/v1
- **API:** https://api.fedidb.org
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Social network platforms ranked by size, with user and server counts

`social.fedidb_fediverse_sta_stats.get` · `GET /v1/software` · passed 3/3 live tests, ~154 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `limit` | no | integer | `5` |

Example:

```json
{
  "action": "social.fedidb_fediverse_sta_stats.get",
  "inputs": {
    "limit": 5
  }
}
```

## Site map

Crawled 1 page(s) on https://fedidb.org.

