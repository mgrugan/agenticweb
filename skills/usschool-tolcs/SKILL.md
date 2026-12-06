# Tree of Life Christian Schools

The official website of Tree of Life Christian Schools: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://tolcs.org
- **API:** https://tolcs.org/wp-json/wp/v2
- **robots.txt:** 8 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Tree of Life Christian Schools

`education.usschool_tolcs_news.search` · `GET /posts` · passed 3/3 live tests, ~696 ms

Latest news, announcements and notices published on the official website of Tree of Life Christian Schools, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_tolcs_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Tree of Life Christian Schools

`education.usschool_tolcs_pages.search` · `GET /pages` · passed 3/3 live tests, ~1058 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Tree of Life Christian Schools.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_tolcs_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Tree of Life Christian Schools

`education.usschool_tolcs_search.search` · `GET /search` · passed 3/3 live tests, ~1534 ms

Search all news and pages on the official website of Tree of Life Christian Schools and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"foundation"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_tolcs_search.search",
  "inputs": {
    "search": "foundation",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://tolcs.org.

