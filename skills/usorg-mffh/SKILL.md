# Missouri Foundation for Health

The official website of Missouri Foundation for Health: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://mffh.org
- **API:** https://mffh.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Missouri Foundation for Health

`business.usorg_mffh_news.search` · `GET /posts` · passed 3/3 live tests, ~1114 ms

Latest news, announcements and notices published on the official website of Missouri Foundation for Health, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_mffh_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Missouri Foundation for Health

`business.usorg_mffh_pages.search` · `GET /pages` · passed 3/3 live tests, ~394 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Missouri Foundation for Health.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_mffh_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Missouri Foundation for Health

`business.usorg_mffh_search.search` · `GET /search` · passed 3/3 live tests, ~957 ms

Search all news and pages on the official website of Missouri Foundation for Health and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"changemaking"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.usorg_mffh_search.search",
  "inputs": {
    "search": "changemaking",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://mffh.org.

