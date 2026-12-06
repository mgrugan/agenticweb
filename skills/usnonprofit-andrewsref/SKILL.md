# Andrews Research & Education Foundation

The official website of Andrews Research & Education Foundation: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.andrewsref.org
- **API:** https://www.andrewsref.org/wp-json/wp/v2
- **robots.txt:** 5 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Andrews Research & Education Foundation

`social.usnonprofit_andrewsr_news.search` · `GET /posts` · passed 3/3 live tests, ~834 ms

Latest news, announcements and notices published on the official website of Andrews Research & Education Foundation, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_andrewsr_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Andrews Research & Education Foundation

`social.usnonprofit_andrewsr_pages.search` · `GET /pages` · passed 3/3 live tests, ~1478 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Andrews Research & Education Foundation.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_andrewsr_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Andrews Research & Education Fou…

`social.usnonprofit_andrewsr_search.search` · `GET /search` · passed 3/3 live tests, ~1643 ms

Search all news and pages on the official website of Andrews Research & Education Foundation and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"development"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_andrewsr_search.search",
  "inputs": {
    "search": "development",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.andrewsref.org.

