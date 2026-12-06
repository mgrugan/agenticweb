# Forest Products Society

The official website of Forest Products Society: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://forestprod.org
- **API:** https://forestprod.org/wp-json/wp/v2
- **robots.txt:** 7 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Forest Products Society

`social.usnonprofit_forestpr_news.search` · `GET /posts` · passed 3/3 live tests, ~636 ms

Latest news, announcements and notices published on the official website of Forest Products Society, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_forestpr_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Forest Products Society

`social.usnonprofit_forestpr_pages.search` · `GET /pages` · passed 3/3 live tests, ~1698 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Forest Products Society.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_forestpr_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Forest Products Society

`social.usnonprofit_forestpr_search.search` · `GET /search` · passed 3/3 live tests, ~4126 ms

Search all news and pages on the official website of Forest Products Society and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"recipients"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_forestpr_search.search",
  "inputs": {
    "search": "recipients",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://forestprod.org.

