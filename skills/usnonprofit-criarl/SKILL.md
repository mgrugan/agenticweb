# Consortium of Rhode Island Academic and Research Libraries

The official website of Consortium of Rhode Island Academic and Research Libraries: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.criarl.org
- **API:** https://www.criarl.org/wp-json/wp/v2
- **robots.txt:** 8 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Consortium of Rhode Island Academic and Re…

`social.usnonprofit_criarl_news.search` · `GET /posts` · passed 3/3 live tests, ~1446 ms

Latest news, announcements and notices published on the official website of Consortium of Rhode Island Academic and Research Libraries, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_criarl_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Consortium of Rhode Island Acade…

`social.usnonprofit_criarl_search.search` · `GET /search` · passed 3/3 live tests, ~3203 ms

Search all news and pages on the official website of Consortium of Rhode Island Academic and Research Libraries and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"hello"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_criarl_search.search",
  "inputs": {
    "search": "hello",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.criarl.org.

## Not used

- `/pages`: failed live test: timeout

