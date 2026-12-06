# The United Way of Youngstown and the Mahoning Valley

The official website of The United Way of Youngstown and the Mahoning Valley: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://ymvunitedway.org
- **API:** https://ymvunitedway.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The United Way of Youngstown and the Mahon…

`social.usnonprofit_ymvunite_news.search` · `GET /posts` · passed 3/3 live tests, ~1684 ms

Latest news, announcements and notices published on the official website of The United Way of Youngstown and the Mahoning Valley, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ymvunite_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The United Way of Youngstown and the Ma…

`social.usnonprofit_ymvunite_pages.search` · `GET /pages` · passed 3/3 live tests, ~748 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The United Way of Youngstown and the Mahoning Valley.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ymvunite_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The United Way of Youngstown and…

`social.usnonprofit_ymvunite_search.search` · `GET /search` · passed 3/3 live tests, ~1217 ms

Search all news and pages on the official website of The United Way of Youngstown and the Mahoning Valley and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"announcement"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_ymvunite_search.search",
  "inputs": {
    "search": "announcement",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://ymvunitedway.org.
Publishes llms.txt.

