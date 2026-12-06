# Interdisciplinary Dental Education Academy

The official website of Interdisciplinary Dental Education Academy: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://www.ideausa.net
- **API:** https://www.ideausa.net/wp-json/wp/v2
- **robots.txt:** 6 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Interdisciplinary Dental Education Academy

`business.usorg_ideausa_news.search` · `GET /posts` · passed 3/3 live tests, ~1797 ms

Latest news, announcements and notices published on the official website of Interdisciplinary Dental Education Academy, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_ideausa_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Interdisciplinary Dental Education Academy

`business.usorg_ideausa_pages.search` · `GET /pages` · passed 3/3 live tests, ~488 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Interdisciplinary Dental Education Academy.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_ideausa_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Interdisciplinary Dental Educati…

`business.usorg_ideausa_search.search` · `GET /search` · passed 3/3 live tests, ~691 ms

Search all news and pages on the official website of Interdisciplinary Dental Education Academy and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"regeneration"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.usorg_ideausa_search.search",
  "inputs": {
    "search": "regeneration",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.ideausa.net.

