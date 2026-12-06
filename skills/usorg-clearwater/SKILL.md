# Hudson River Sloop Clearwater, Inc.

The official website of Hudson River Sloop Clearwater, Inc.: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://www.clearwater.org
- **API:** https://www.clearwater.org/wp-json/wp/v2
- **robots.txt:** 6 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Hudson River Sloop Clearwater, Inc

`business.usorg_clearwater_news.search` · `GET /posts` · passed 3/3 live tests, ~1964 ms

Latest news, announcements and notices published on the official website of Hudson River Sloop Clearwater, Inc., newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_clearwater_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Hudson River Sloop Clearwater, Inc

`business.usorg_clearwater_pages.search` · `GET /pages` · passed 3/3 live tests, ~1680 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Hudson River Sloop Clearwater, Inc..

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_clearwater_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Hudson River Sloop Clearwater, Inc

`business.usorg_clearwater_search.search` · `GET /search` · passed 3/3 live tests, ~1996 ms

Search all news and pages on the official website of Hudson River Sloop Clearwater, Inc. and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"clearwater"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.usorg_clearwater_search.search",
  "inputs": {
    "search": "clearwater",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.clearwater.org.

