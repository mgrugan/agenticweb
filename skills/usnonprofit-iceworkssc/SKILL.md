# IceWorks Skating Club

The official website of IceWorks Skating Club: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://iceworkssc.org
- **API:** https://iceworkssc.org/wp-json/wp/v2
- **robots.txt:** 13 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from IceWorks Skating Club

`social.usnonprofit_iceworks_news.search` · `GET /posts` · passed 3/3 live tests, ~3428 ms

Latest news, announcements and notices published on the official website of IceWorks Skating Club, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_iceworks_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of IceWorks Skating Club

`social.usnonprofit_iceworks_search.search` · `GET /search` · passed 3/3 live tests, ~3318 ms

Search all news and pages on the official website of IceWorks Skating Club and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"championships"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_iceworks_search.search",
  "inputs": {
    "search": "championships",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://iceworkssc.org.

## Not used

- `/pages`: failed live test: HTTP 403

