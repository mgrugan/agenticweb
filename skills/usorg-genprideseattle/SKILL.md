# GenPride

The official website of GenPride: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://genprideseattle.org
- **API:** https://genprideseattle.org/wp-json/wp/v2
- **robots.txt:** 13 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from GenPride

`business.usorg_genprideseattl_news.search` · `GET /posts` · passed 3/3 live tests, ~234 ms

Latest news, announcements and notices published on the official website of GenPride, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_genprideseattl_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of GenPride

`business.usorg_genprideseattl_pages.search` · `GET /pages` · passed 3/3 live tests, ~1341 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of GenPride.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_genprideseattl_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of GenPride

`business.usorg_genprideseattl_search.search` · `GET /search` · passed 3/3 live tests, ~837 ms

Search all news and pages on the official website of GenPride and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"preparing"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.usorg_genprideseattl_search.search",
  "inputs": {
    "search": "preparing",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://genprideseattle.org.

