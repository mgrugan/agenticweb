# Northern Plains Resource Council

The official website of Northern Plains Resource Council: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://northernplains.org
- **API:** https://northernplains.org/wp-json/wp/v2
- **robots.txt:** 5 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Northern Plains Resource Council

`social.usnonprofit_northern_news.search` · `GET /posts` · passed 3/3 live tests, ~1145 ms

Latest news, announcements and notices published on the official website of Northern Plains Resource Council, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_northern_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Northern Plains Resource Council

`social.usnonprofit_northern_pages.search` · `GET /pages` · passed 3/3 live tests, ~1199 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Northern Plains Resource Council.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_northern_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Northern Plains Resource Council

`social.usnonprofit_northern_search.search` · `GET /search` · passed 3/3 live tests, ~1672 ms

Search all news and pages on the official website of Northern Plains Resource Council and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"thanksgiving"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_northern_search.search",
  "inputs": {
    "search": "thanksgiving",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://northernplains.org.

