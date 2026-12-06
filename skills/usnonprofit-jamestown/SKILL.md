# Jamestown Foundation

The official website of Jamestown Foundation: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://jamestown.org
- **API:** https://jamestown.org/wp-json/wp/v2
- **robots.txt:** 0 rules apply, crawl delay 100s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Jamestown Foundation

`social.usnonprofit_jamestow_news.search` · `GET /posts` · passed 3/3 live tests, ~2302 ms

Latest news, announcements and notices published on the official website of Jamestown Foundation, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_jamestow_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Jamestown Foundation

`social.usnonprofit_jamestow_pages.search` · `GET /pages` · passed 3/3 live tests, ~2674 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Jamestown Foundation.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_jamestow_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://jamestown.org.

## Not used

- `/search`: failed live test: HTTP 504

