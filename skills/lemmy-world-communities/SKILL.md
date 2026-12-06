# Lemmy.world Communities

See the most popular discussions and the biggest communities on Lemmy.world, a large Reddit-style community site, to learn what people are talking about.

- **Category:** social
- **Website:** https://join-lemmy.org/api/
- **API:** https://lemmy.world
- **robots.txt:** 12 rules apply, crawl delay 60s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Top posts across all communities, with vote and comment counts

`social.lemmy_world_communit_posts.get` · `GET /api/v3/post/list` · passed 3/3 live tests, ~401 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `sort` | no | string |  |
| `limit` | no | integer | `10` |
| `type_` | no | string |  |

Example:

```json
{
  "action": "social.lemmy_world_communit_posts.get",
  "inputs": {
    "limit": 10
  }
}
```

### Largest and most active communities with subscriber counts

`social.lemmy_world_communit_communities.get` · `GET /api/v3/community/list` · passed 3/3 live tests, ~227 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `sort` | no | string |  |
| `limit` | no | integer | `5` |
| `type_` | no | string |  |

Example:

```json
{
  "action": "social.lemmy_world_communit_communities.get",
  "inputs": {
    "limit": 5
  }
}
```

## Site map

Crawled 1 page(s) on https://join-lemmy.org.

