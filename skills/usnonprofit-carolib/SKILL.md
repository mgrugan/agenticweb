# Caroline County Public Library

The official website of Caroline County Public Library: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://carolib.org
- **API:** https://carolib.org/wp-json/wp/v2
- **robots.txt:** 5 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Caroline County Public Library

`social.usnonprofit_carolib_news.search` · `GET /posts` · passed 3/3 live tests, ~2273 ms

Latest news, announcements and notices published on the official website of Caroline County Public Library, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_carolib_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Caroline County Public Library

`social.usnonprofit_carolib_pages.search` · `GET /pages` · passed 3/3 live tests, ~1034 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Caroline County Public Library.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_carolib_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Caroline County Public Library

`social.usnonprofit_carolib_search.search` · `GET /search` · passed 3/3 live tests, ~1204 ms

Search all news and pages on the official website of Caroline County Public Library and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"reading"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_carolib_search.search",
  "inputs": {
    "search": "reading",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://carolib.org.
Publishes llms.txt.

