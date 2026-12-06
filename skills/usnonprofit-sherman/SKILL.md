# Sherman College of Chiropractic

The official website of Sherman College of Chiropractic: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.sherman.edu
- **API:** https://www.sherman.edu/wp-json/wp/v2
- **robots.txt:** 5 rules apply, crawl delay 60s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Sherman College of Chiropractic

`social.usnonprofit_sherman_news.search` · `GET /posts` · passed 3/3 live tests, ~2209 ms

Latest news, announcements and notices published on the official website of Sherman College of Chiropractic, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_sherman_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Sherman College of Chiropractic

`social.usnonprofit_sherman_pages.search` · `GET /pages` · passed 3/3 live tests, ~1830 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Sherman College of Chiropractic.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_sherman_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Sherman College of Chiropractic

`social.usnonprofit_sherman_search.search` · `GET /search` · passed 3/3 live tests, ~4094 ms

Search all news and pages on the official website of Sherman College of Chiropractic and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"sherman"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_sherman_search.search",
  "inputs": {
    "search": "sherman",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.sherman.edu.

