# Harrisburg University of Science and Technology

The official website of Harrisburg University of Science and Technology: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://harrisburgu.edu
- **API:** https://harrisburgu.edu/wp-json/wp/v2
- **robots.txt:** 0 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Harrisburg University of Science and Techn…

`business.usorg_harrisburgu_news.search` · `GET /posts` · passed 3/3 live tests, ~3638 ms

Latest news, announcements and notices published on the official website of Harrisburg University of Science and Technology, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_harrisburgu_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Harrisburg University of Science and Te…

`business.usorg_harrisburgu_pages.search` · `GET /pages` · passed 3/3 live tests, ~1434 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Harrisburg University of Science and Technology.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_harrisburgu_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Harrisburg University of Science…

`business.usorg_harrisburgu_search.search` · `GET /search` · passed 3/3 live tests, ~1556 ms

Search all news and pages on the official website of Harrisburg University of Science and Technology and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"spotlight"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.usorg_harrisburgu_search.search",
  "inputs": {
    "search": "spotlight",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://harrisburgu.edu.

