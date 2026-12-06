# AOMA Graduate School of Integrative Medicine

The official website of AOMA Graduate School of Integrative Medicine: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://www.aoma.edu
- **API:** https://www.aoma.edu/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from AOMA Graduate School of Integrative Medicine

`business.usorg_aoma_news.search` · `GET /posts` · passed 3/3 live tests, ~723 ms

Latest news, announcements and notices published on the official website of AOMA Graduate School of Integrative Medicine, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_aoma_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of AOMA Graduate School of Integrative Med…

`business.usorg_aoma_pages.search` · `GET /pages` · passed 3/3 live tests, ~705 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of AOMA Graduate School of Integrative Medicine.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_aoma_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of AOMA Graduate School of Integrat…

`business.usorg_aoma_search.search` · `GET /search` · passed 3/3 live tests, ~1598 ms

Search all news and pages on the official website of AOMA Graduate School of Integrative Medicine and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"acupuncture"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.usorg_aoma_search.search",
  "inputs": {
    "search": "acupuncture",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.aoma.edu.

