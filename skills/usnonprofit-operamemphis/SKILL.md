# Opera Memphis

The official website of Opera Memphis: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://operamemphis.org
- **API:** https://operamemphis.org/wp-json/wp/v2
- **robots.txt:** 13 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Opera Memphis

`social.usnonprofit_operamem_news.search` · `GET /posts` · passed 3/3 live tests, ~1284 ms

Latest news, announcements and notices published on the official website of Opera Memphis, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_operamem_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Opera Memphis

`social.usnonprofit_operamem_pages.search` · `GET /pages` · passed 3/3 live tests, ~962 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Opera Memphis.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_operamem_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Opera Memphis

`social.usnonprofit_operamem_search.search` · `GET /search` · passed 3/3 live tests, ~1597 ms

Search all news and pages on the official website of Opera Memphis and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"ostranders"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_operamem_search.search",
  "inputs": {
    "search": "ostranders",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://operamemphis.org.
Publishes llms.txt.

