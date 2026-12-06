# Loaves & Fishes, Charlotte

The official website of Loaves & Fishes, Charlotte: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://loavesandfishes.org
- **API:** https://loavesandfishes.org/wp-json/wp/v2
- **robots.txt:** 6 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Loaves & Fishes, Charlotte

`social.usnonprofit_loavesan_news.search` · `GET /posts` · passed 3/3 live tests, ~863 ms

Latest news, announcements and notices published on the official website of Loaves & Fishes, Charlotte, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_loavesan_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Loaves & Fishes, Charlotte

`social.usnonprofit_loavesan_pages.search` · `GET /pages` · passed 3/3 live tests, ~463 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Loaves & Fishes, Charlotte.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_loavesan_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Loaves & Fishes, Charlotte

`social.usnonprofit_loavesan_search.search` · `GET /search` · passed 3/3 live tests, ~226 ms

Search all news and pages on the official website of Loaves & Fishes, Charlotte and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"friendship"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_loavesan_search.search",
  "inputs": {
    "search": "friendship",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://loavesandfishes.org.

