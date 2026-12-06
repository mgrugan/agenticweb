# Camden County College

The official website of Camden County College: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.camdencc.edu
- **API:** https://www.camdencc.edu/wp-json/wp/v2
- **robots.txt:** 9 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Camden County College

`education.usschool_camdencc_news.search` · `GET /posts` · passed 3/3 live tests, ~2079 ms

Latest news, announcements and notices published on the official website of Camden County College, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_camdencc_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Camden County College

`education.usschool_camdencc_pages.search` · `GET /pages` · passed 3/3 live tests, ~1597 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Camden County College.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_camdencc_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Camden County College

`education.usschool_camdencc_search.search` · `GET /search` · passed 3/3 live tests, ~1851 ms

Search all news and pages on the official website of Camden County College and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"scholarship"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_camdencc_search.search",
  "inputs": {
    "search": "scholarship",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.camdencc.edu.
Publishes llms.txt.

