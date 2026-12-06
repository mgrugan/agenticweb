# North Central Regional Transit District

The official website of North Central Regional Transit District: latest news and announcements, information pages and site-wide search.

- **Category:** travel
- **Website:** https://www.ncrtd.org
- **API:** https://www.ncrtd.org/wp-json/wp/v2
- **robots.txt:** 15 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from North Central Regional Transit District

`travel.ustransport_ncrtd_news.search` · `GET /posts` · passed 3/3 live tests, ~715 ms

Latest news, announcements and notices published on the official website of North Central Regional Transit District, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "travel.ustransport_ncrtd_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of North Central Regional Transit District

`travel.ustransport_ncrtd_pages.search` · `GET /pages` · passed 3/3 live tests, ~237 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of North Central Regional Transit District.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "travel.ustransport_ncrtd_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of North Central Regional Transit D…

`travel.ustransport_ncrtd_search.search` · `GET /search` · passed 3/3 live tests, ~216 ms

Search all news and pages on the official website of North Central Regional Transit District and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"campus"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "travel.ustransport_ncrtd_search.search",
  "inputs": {
    "search": "campus",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.ncrtd.org.

