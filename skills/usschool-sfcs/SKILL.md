# Santa Fe Christian Schools

The official website of Santa Fe Christian Schools: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://sfcs.net
- **API:** https://sfcs.net/wp-json/wp/v2
- **robots.txt:** 4 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Santa Fe Christian Schools

`education.usschool_sfcs_news.search` · `GET /posts` · passed 3/3 live tests, ~439 ms

Latest news, announcements and notices published on the official website of Santa Fe Christian Schools, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_sfcs_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Santa Fe Christian Schools

`education.usschool_sfcs_pages.search` · `GET /pages` · passed 3/3 live tests, ~1246 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Santa Fe Christian Schools.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_sfcs_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Santa Fe Christian Schools

`education.usschool_sfcs_search.search` · `GET /search` · passed 3/3 live tests, ~1094 ms

Search all news and pages on the official website of Santa Fe Christian Schools and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"intelligent"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_sfcs_search.search",
  "inputs": {
    "search": "intelligent",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://sfcs.net.

