# Providence St. Mel School

The official website of Providence St. Mel School: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://psmnow.com
- **API:** https://psmnow.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Providence St. Mel School

`education.usschool_psmnow_news.search` · `GET /posts` · passed 3/3 live tests, ~1405 ms

Latest news, announcements and notices published on the official website of Providence St. Mel School, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_psmnow_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Providence St. Mel School

`education.usschool_psmnow_pages.search` · `GET /pages` · passed 3/3 live tests, ~1695 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Providence St. Mel School.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_psmnow_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Providence St. Mel School

`education.usschool_psmnow_search.search` · `GET /search` · passed 3/3 live tests, ~1601 ms

Search all news and pages on the official website of Providence St. Mel School and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"tournament"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_psmnow_search.search",
  "inputs": {
    "search": "tournament",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://psmnow.com.

