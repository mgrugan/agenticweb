# Deerfield Academy

The official website of Deerfield Academy: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.deerfield.edu
- **API:** https://www.deerfield.edu/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Deerfield Academy

`education.usschool_deerfield_news.search` · `GET /posts` · passed 3/3 live tests, ~1973 ms

Latest news, announcements and notices published on the official website of Deerfield Academy, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_deerfield_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Deerfield Academy

`education.usschool_deerfield_pages.search` · `GET /pages` · passed 3/3 live tests, ~1409 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Deerfield Academy.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_deerfield_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Deerfield Academy

`education.usschool_deerfield_search.search` · `GET /search` · passed 3/3 live tests, ~1096 ms

Search all news and pages on the official website of Deerfield Academy and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"application"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_deerfield_search.search",
  "inputs": {
    "search": "application",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.deerfield.edu.

