# Trinity College

The official website of Trinity College: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.trinitycollege.edu
- **API:** https://www.trinitycollege.edu/wp-json/wp/v2
- **robots.txt:** 5 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Trinity College

`education.usschool_trinitycoll_news.search` · `GET /posts` · passed 3/3 live tests, ~1334 ms

Latest news, announcements and notices published on the official website of Trinity College, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_trinitycoll_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Trinity College

`education.usschool_trinitycoll_pages.search` · `GET /pages` · passed 3/3 live tests, ~1287 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Trinity College.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_trinitycoll_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Trinity College

`education.usschool_trinitycoll_search.search` · `GET /search` · passed 3/3 live tests, ~1485 ms

Search all news and pages on the official website of Trinity College and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"basketball"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_trinitycoll_search.search",
  "inputs": {
    "search": "basketball",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.trinitycollege.edu.

