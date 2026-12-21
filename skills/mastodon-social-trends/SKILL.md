# Mastodon Trends (mastodon.social)

See which hashtags, news links and posts are trending on Mastodon's largest server, read recent public posts for any hashtag, and look up a public account.

- **Category:** social
- **Website:** https://docs.joinmastodon.org/methods/trends/
- **API:** https://mastodon.social
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### Hashtags trending now, with daily use counts for the past week

`social.mastodon_social_tren_trends.list` · `GET /api/v1/trends/tags` · passed 3/3 live tests, ~1212 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "social.mastodon_social_tren_trends.list",
  "inputs": {
    "limit": 10
  }
}
```

### News articles and links being shared the most right now

`social.mastodon_social_tren_trends2.list` · `GET /api/v1/trends/links` · passed 3/3 live tests, ~169 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `limit` | no | integer | `5` |

Example:

```json
{
  "action": "social.mastodon_social_tren_trends2.list",
  "inputs": {
    "limit": 5
  }
}
```

### Posts gaining the most attention right now

`social.mastodon_social_tren_trends3.list` · `GET /api/v1/trends/statuses` · passed 3/3 live tests, ~464 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `limit` | no | integer | `5` |

Example:

```json
{
  "action": "social.mastodon_social_tren_trends3.list",
  "inputs": {
    "limit": 5
  }
}
```

### Most recent public posts using a hashtag

`social.mastodon_social_tren_posts.get` · `GET /api/v1/timelines/tag/{tag}` · passed 3/3 live tests, ~113 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `tag` | yes | string | `"marketing"` |
| `limit` | no | integer | `5` |

Example:

```json
{
  "action": "social.mastodon_social_tren_posts.get",
  "inputs": {
    "tag": "marketing",
    "limit": 5
  }
}
```

### Public account details: followers, post count and bio

`social.mastodon_social_tren_profiles.get` · `GET /api/v1/accounts/lookup` · passed 3/3 live tests, ~121 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `acct` | yes | string | `"Mastodon"` |

Example:

```json
{
  "action": "social.mastodon_social_tren_profiles.get",
  "inputs": {
    "acct": "Mastodon"
  }
}
```

## Site map

Crawled 1 page(s) on https://docs.joinmastodon.org.

