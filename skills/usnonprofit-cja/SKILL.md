# Center for Justice and Accountability

The official website of Center for Justice and Accountability: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://cja.org
- **API:** https://cja.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Center for Justice and Accountability

`social.usnonprofit_cja_news.search` · `GET /posts` · passed 3/3 live tests, ~1749 ms

Latest news, announcements and notices published on the official website of Center for Justice and Accountability, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_cja_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Center for Justice and Accountability

`social.usnonprofit_cja_pages.search` · `GET /pages` · passed 3/3 live tests, ~1545 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Center for Justice and Accountability.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_cja_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Center for Justice and Accountab…

`social.usnonprofit_cja_search.search` · `GET /search` · passed 3/3 live tests, ~2295 ms

Search all news and pages on the official website of Center for Justice and Accountability and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"magistrado"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_cja_search.search",
  "inputs": {
    "search": "magistrado",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://cja.org.

