# The Columbus Museum

The official website of The Columbus Museum: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.comuga.org
- **API:** https://www.comuga.org/wp-json/wp/v2
- **robots.txt:** 6 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The Columbus Museum

`social.usnonprofit_comuga_news.search` · `GET /posts` · passed 3/3 live tests, ~1623 ms

Latest news, announcements and notices published on the official website of The Columbus Museum, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_comuga_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The Columbus Museum

`social.usnonprofit_comuga_pages.search` · `GET /pages` · passed 3/3 live tests, ~1348 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The Columbus Museum.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_comuga_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The Columbus Museum

`social.usnonprofit_comuga_search.search` · `GET /search` · passed 3/3 live tests, ~1545 ms

Search all news and pages on the official website of The Columbus Museum and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"remembering"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_comuga_search.search",
  "inputs": {
    "search": "remembering",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.comuga.org.

