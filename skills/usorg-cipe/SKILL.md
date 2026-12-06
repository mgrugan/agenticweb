# Center for International Private Enterprise

The official website of Center for International Private Enterprise: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://cipe.org
- **API:** https://cipe.org/wp-json/wp/v2
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Center for International Private Enterprise

`business.usorg_cipe_news.search` · `GET /posts` · passed 3/3 live tests, ~1887 ms

Latest news, announcements and notices published on the official website of Center for International Private Enterprise, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_cipe_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Center for International Private Enterp…

`business.usorg_cipe_pages.search` · `GET /pages` · passed 3/3 live tests, ~1064 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Center for International Private Enterprise.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_cipe_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Center for International Private…

`business.usorg_cipe_search.search` · `GET /search` · passed 3/3 live tests, ~1301 ms

Search all news and pages on the official website of Center for International Private Enterprise and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"strengthening"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.usorg_cipe_search.search",
  "inputs": {
    "search": "strengthening",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://cipe.org.
Publishes llms.txt.

