# The Seattle Foundation

The official website of The Seattle Foundation: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://www.seattlefoundation.org
- **API:** https://www.seattlefoundation.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The Seattle Foundation

`business.usorg_seattlefoundat_news.search` · `GET /posts` · passed 3/3 live tests, ~279 ms

Latest news, announcements and notices published on the official website of The Seattle Foundation, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_seattlefoundat_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The Seattle Foundation

`business.usorg_seattlefoundat_pages.search` · `GET /pages` · passed 3/3 live tests, ~325 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The Seattle Foundation.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_seattlefoundat_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The Seattle Foundation

`business.usorg_seattlefoundat_search.search` · `GET /search` · passed 3/3 live tests, ~490 ms

Search all news and pages on the official website of The Seattle Foundation and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"pocket"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.usorg_seattlefoundat_search.search",
  "inputs": {
    "search": "pocket",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.seattlefoundation.org.

