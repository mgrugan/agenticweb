# International Anesthesia Research Society

The official website of International Anesthesia Research Society: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.iars.org
- **API:** https://www.iars.org/wp-json/wp/v2
- **robots.txt:** 3 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from International Anesthesia Research Society

`social.usnonprofit_iars_news.search` · `GET /posts` · passed 3/3 live tests, ~947 ms

Latest news, announcements and notices published on the official website of International Anesthesia Research Society, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_iars_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of International Anesthesia Research Society

`social.usnonprofit_iars_pages.search` · `GET /pages` · passed 3/3 live tests, ~1953 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of International Anesthesia Research Society.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_iars_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of International Anesthesia Researc…

`social.usnonprofit_iars_search.search` · `GET /search` · passed 3/3 live tests, ~1137 ms

Search all news and pages on the official website of International Anesthesia Research Society and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"california"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_iars_search.search",
  "inputs": {
    "search": "california",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.iars.org.

