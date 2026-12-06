# University of St. Augustine for Health Sciences

The official website of University of St. Augustine for Health Sciences: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://www.usa.edu
- **API:** https://www.usa.edu/wp-json/wp/v2
- **robots.txt:** 36 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from University of St. Augustine for Health Sci…

`business.usorg_usa_news.search` · `GET /posts` · passed 3/3 live tests, ~1760 ms

Latest news, announcements and notices published on the official website of University of St. Augustine for Health Sciences, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_usa_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of University of St. Augustine for Health …

`business.usorg_usa_pages.search` · `GET /pages` · passed 3/3 live tests, ~302 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of University of St. Augustine for Health Sciences.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_usa_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of University of St. Augustine for …

`business.usorg_usa_search.search` · `GET /search` · passed 3/3 live tests, ~414 ms

Search all news and pages on the official website of University of St. Augustine for Health Sciences and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"pathologist"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.usorg_usa_search.search",
  "inputs": {
    "search": "pathologist",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.usa.edu.

