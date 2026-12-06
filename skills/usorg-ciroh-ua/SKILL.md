# Cooperative Institute for Research to Operations in Hydrology

The official website of Cooperative Institute for Research to Operations in Hydrology: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://ciroh.ua.edu
- **API:** https://ciroh.ua.edu/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Cooperative Institute for Research to Oper…

`business.usorg_ciroh_ua_news.search` · `GET /posts` · passed 3/3 live tests, ~1052 ms

Latest news, announcements and notices published on the official website of Cooperative Institute for Research to Operations in Hydrology, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_ciroh_ua_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Cooperative Institute for Research to O…

`business.usorg_ciroh_ua_pages.search` · `GET /pages` · passed 3/3 live tests, ~759 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Cooperative Institute for Research to Operations in Hydrology.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_ciroh_ua_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Cooperative Institute for Resear…

`business.usorg_ciroh_ua_search.search` · `GET /search` · passed 3/3 live tests, ~674 ms

Search all news and pages on the official website of Cooperative Institute for Research to Operations in Hydrology and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"articles"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.usorg_ciroh_ua_search.search",
  "inputs": {
    "search": "articles",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://ciroh.ua.edu.

