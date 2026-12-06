# Perkins School for the Blind

The official website of Perkins School for the Blind: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.perkins.org
- **API:** https://www.perkins.org/wp-json/wp/v2
- **robots.txt:** 0 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Perkins School for the Blind

`education.usschool_perkins_news.search` · `GET /posts` · passed 3/3 live tests, ~1950 ms

Latest news, announcements and notices published on the official website of Perkins School for the Blind, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_perkins_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Perkins School for the Blind

`education.usschool_perkins_search.search` · `GET /search` · passed 3/3 live tests, ~2246 ms

Search all news and pages on the official website of Perkins School for the Blind and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"commemorative"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_perkins_search.search",
  "inputs": {
    "search": "commemorative",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.perkins.org.
Publishes llms.txt.

## Not used

- `/pages`: failed live test: not JSON

