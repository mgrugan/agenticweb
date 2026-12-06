# New York Coalition for Open Government

The official website of New York Coalition for Open Government: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://nyopengov.org
- **API:** https://nyopengov.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from New York Coalition for Open Government

`social.usnonprofit_nyopengo_news.search` · `GET /posts` · passed 3/3 live tests, ~966 ms

Latest news, announcements and notices published on the official website of New York Coalition for Open Government, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_nyopengo_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of New York Coalition for Open Government

`social.usnonprofit_nyopengo_pages.search` · `GET /pages` · passed 3/3 live tests, ~1065 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of New York Coalition for Open Government.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_nyopengo_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of New York Coalition for Open Gove…

`social.usnonprofit_nyopengo_search.search` · `GET /search` · passed 3/3 live tests, ~866 ms

Search all news and pages on the official website of New York Coalition for Open Government and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"silence"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_nyopengo_search.search",
  "inputs": {
    "search": "silence",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://nyopengov.org.

