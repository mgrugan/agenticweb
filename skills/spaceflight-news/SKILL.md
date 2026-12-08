# Spaceflight News

Get the latest space news articles and mission reports from many outlets, for current-events starters in science lessons.

- **Category:** science
- **Website:** https://api.spaceflightnewsapi.net/v4/docs/
- **API:** https://api.spaceflightnewsapi.net
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### List recent space news articles

`science.spaceflight_news_space.search` · `GET /v4/articles/` · passed 3/3 live tests, ~254 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `limit` | yes | integer | `5` |
| `search` | no | string |  |

Example:

```json
{
  "action": "science.spaceflight_news_space.search",
  "inputs": {
    "limit": 5
  }
}
```

### List recent mission reports

`science.spaceflight_news_space.list` · `GET /v4/reports/` · passed 3/3 live tests, ~141 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `limit` | yes | integer | `3` |

Example:

```json
{
  "action": "science.spaceflight_news_space.list",
  "inputs": {
    "limit": 3
  }
}
```

## Site map

Crawled 1 page(s) on https://api.spaceflightnewsapi.net.

