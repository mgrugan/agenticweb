# American Association of Political Consultants

The official website of American Association of Political Consultants: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://theaapc.org
- **API:** https://theaapc.org/wp-json/wp/v2
- **robots.txt:** 7 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from American Association of Political Consultants

`social.usnonprofit_theaapc_news.search` · `GET /posts` · passed 3/3 live tests, ~2838 ms

Latest news, announcements and notices published on the official website of American Association of Political Consultants, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_theaapc_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of American Association of Political Consu…

`social.usnonprofit_theaapc_pages.search` · `GET /pages` · passed 3/3 live tests, ~2184 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of American Association of Political Consultants.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_theaapc_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of American Association of Politica…

`social.usnonprofit_theaapc_search.search` · `GET /search` · passed 3/3 live tests, ~2469 ms

Search all news and pages on the official website of American Association of Political Consultants and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"foundation"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_theaapc_search.search",
  "inputs": {
    "search": "foundation",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://theaapc.org.

