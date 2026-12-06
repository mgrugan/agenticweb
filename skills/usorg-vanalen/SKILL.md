# Van Alen Institute

The official website of Van Alen Institute: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://www.vanalen.org
- **API:** https://www.vanalen.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Van Alen Institute

`business.usorg_vanalen_news.search` · `GET /posts` · passed 3/3 live tests, ~1193 ms

Latest news, announcements and notices published on the official website of Van Alen Institute, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_vanalen_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Van Alen Institute

`business.usorg_vanalen_pages.search` · `GET /pages` · passed 3/3 live tests, ~106 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Van Alen Institute.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_vanalen_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Van Alen Institute

`business.usorg_vanalen_search.search` · `GET /search` · passed 3/3 live tests, ~564 ms

Search all news and pages on the official website of Van Alen Institute and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"happened"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.usorg_vanalen_search.search",
  "inputs": {
    "search": "happened",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.vanalen.org.

