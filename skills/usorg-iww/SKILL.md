# Industrial Workers of the World

The official website of Industrial Workers of the World: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://www.iww.org
- **API:** https://www.iww.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Industrial Workers of the World

`business.usorg_iww_news.search` · `GET /posts` · passed 3/3 live tests, ~996 ms

Latest news, announcements and notices published on the official website of Industrial Workers of the World, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_iww_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Industrial Workers of the World

`business.usorg_iww_pages.search` · `GET /pages` · passed 3/3 live tests, ~1387 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Industrial Workers of the World.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_iww_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Industrial Workers of the World

`business.usorg_iww_search.search` · `GET /search` · passed 3/3 live tests, ~803 ms

Search all news and pages on the official website of Industrial Workers of the World and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"trabajadores"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.usorg_iww_search.search",
  "inputs": {
    "search": "trabajadores",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.iww.org.

