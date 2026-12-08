# Bluesky Public Profiles and Trends

Look up any public Bluesky account (followers, bio, recent posts), find accounts by name, and see what topics are trending on Bluesky right now.

- **Category:** social
- **Website:** https://docs.bsky.app/docs/advanced-guides/api-directory
- **API:** https://public.api.bsky.app
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Topics trending on Bluesky right now

`social.bluesky_public_trends.list` · `GET /xrpc/app.bsky.unspecced.getTrendingTopics` · passed 3/3 live tests, ~162 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "social.bluesky_public_trends.list",
  "inputs": {
    "limit": 10
  }
}
```

### Profile of a Bluesky account: follower count, post count and bio

`social.bluesky_public_profiles.get` · `GET /xrpc/app.bsky.actor.getProfile` · passed 3/3 live tests, ~189 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `actor` | yes | string | `"bsky.app"` |

Example:

```json
{
  "action": "social.bluesky_public_profiles.get",
  "inputs": {
    "actor": "bsky.app"
  }
}
```

### Find Bluesky accounts by name or keyword

`social.bluesky_public_profiles.search` · `GET /xrpc/app.bsky.actor.searchActors` · passed 3/3 live tests, ~234 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"nasa"` |
| `limit` | no | integer | `5` |

Example:

```json
{
  "action": "social.bluesky_public_profiles.search",
  "inputs": {
    "q": "nasa",
    "limit": 5
  }
}
```

### Latest posts from a Bluesky account with like, repost and reply counts

`social.bluesky_public_posts.get` · `GET /xrpc/app.bsky.feed.getAuthorFeed` · passed 3/3 live tests, ~110 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `actor` | yes | string | `"bsky.app"` |
| `limit` | no | integer | `5` |

Example:

```json
{
  "action": "social.bluesky_public_posts.get",
  "inputs": {
    "actor": "bsky.app",
    "limit": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://docs.bsky.app.

