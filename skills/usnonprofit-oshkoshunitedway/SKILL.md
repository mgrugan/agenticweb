# Oshkosh Area United Way

The official website of Oshkosh Area United Way: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.oshkoshunitedway.org
- **API:** https://www.oshkoshunitedway.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Oshkosh Area United Way

`social.usnonprofit_oshkoshu_news.search` · `GET /posts` · passed 3/3 live tests, ~3257 ms

Latest news, announcements and notices published on the official website of Oshkosh Area United Way, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_oshkoshu_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Oshkosh Area United Way

`social.usnonprofit_oshkoshu_pages.search` · `GET /pages` · passed 3/3 live tests, ~1578 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Oshkosh Area United Way.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_oshkoshu_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Oshkosh Area United Way

`social.usnonprofit_oshkoshu_search.search` · `GET /search` · passed 3/3 live tests, ~1071 ms

Search all news and pages on the official website of Oshkosh Area United Way and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"investing"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_oshkoshu_search.search",
  "inputs": {
    "search": "investing",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.oshkoshunitedway.org.

