# Institute for Research on Race and Public Policy

The official website of Institute for Research on Race and Public Policy: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://irrpp.uic.edu
- **API:** https://irrpp.uic.edu/wp-json/wp/v2
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Institute for Research on Race and Public …

`business.usorg_irrpp_uic_news.search` · `GET /posts` · passed 3/3 live tests, ~1282 ms

Latest news, announcements and notices published on the official website of Institute for Research on Race and Public Policy, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_irrpp_uic_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Institute for Research on Race and Publ…

`business.usorg_irrpp_uic_pages.search` · `GET /pages` · passed 3/3 live tests, ~633 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Institute for Research on Race and Public Policy.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_irrpp_uic_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Institute for Research on Race a…

`business.usorg_irrpp_uic_search.search` · `GET /search` · passed 3/3 live tests, ~721 ms

Search all news and pages on the official website of Institute for Research on Race and Public Policy and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"hello"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.usorg_irrpp_uic_search.search",
  "inputs": {
    "search": "hello",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://irrpp.uic.edu.

