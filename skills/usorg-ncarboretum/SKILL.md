# North Carolina Arboretum

The official website of North Carolina Arboretum: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://ncarboretum.org
- **API:** https://ncarboretum.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from North Carolina Arboretum

`business.usorg_ncarboretum_news.search` · `GET /posts` · passed 3/3 live tests, ~1354 ms

Latest news, announcements and notices published on the official website of North Carolina Arboretum, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_ncarboretum_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of North Carolina Arboretum

`business.usorg_ncarboretum_pages.search` · `GET /pages` · passed 3/3 live tests, ~2258 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of North Carolina Arboretum.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_ncarboretum_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of North Carolina Arboretum

`business.usorg_ncarboretum_search.search` · `GET /search` · passed 3/3 live tests, ~649 ms

Search all news and pages on the official website of North Carolina Arboretum and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"sacred"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.usorg_ncarboretum_search.search",
  "inputs": {
    "search": "sacred",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://ncarboretum.org.

