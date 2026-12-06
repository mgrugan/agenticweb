# Remineralize The Earth

The official website of Remineralize The Earth: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.remineralize.org
- **API:** https://www.remineralize.org/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Remineralize The Earth

`social.usnonprofit_reminera_news.search` · `GET /posts` · passed 3/3 live tests, ~1217 ms

Latest news, announcements and notices published on the official website of Remineralize The Earth, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_reminera_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Remineralize The Earth

`social.usnonprofit_reminera_pages.search` · `GET /pages` · passed 3/3 live tests, ~851 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Remineralize The Earth.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_reminera_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Remineralize The Earth

`social.usnonprofit_reminera_search.search` · `GET /search` · passed 3/3 live tests, ~1161 ms

Search all news and pages on the official website of Remineralize The Earth and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"working"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_reminera_search.search",
  "inputs": {
    "search": "working",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.remineralize.org.

