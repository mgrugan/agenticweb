# Clan Egan Association

The official website of Clan Egan Association: latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://www.clanegan.org
- **API:** https://www.clanegan.org/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Clan Egan Association

`places.usmuseum_clanegan_news.search` · `GET /posts` · passed 3/3 live tests, ~4048 ms

Latest news, announcements and notices published on the official website of Clan Egan Association, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_clanegan_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Clan Egan Association

`places.usmuseum_clanegan_search.search` · `GET /search` · passed 3/3 live tests, ~5450 ms

Search all news and pages on the official website of Clan Egan Association and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"hello"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_clanegan_search.search",
  "inputs": {
    "search": "hello",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.clanegan.org.

## Not used

- `/pages`: failed live test: timeout

