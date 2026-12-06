# Georgetown Institute of Politics and Public Service

The official website of Georgetown Institute of Politics and Public Service: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://politics.georgetown.edu
- **API:** https://politics.georgetown.edu/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Georgetown Institute of Politics and Publi…

`business.usorg_politics_georg_news.search` · `GET /posts` · passed 3/3 live tests, ~1610 ms

Latest news, announcements and notices published on the official website of Georgetown Institute of Politics and Public Service, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_politics_georg_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Georgetown Institute of Politics and Pu…

`business.usorg_politics_georg_pages.search` · `GET /pages` · passed 3/3 live tests, ~769 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Georgetown Institute of Politics and Public Service.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_politics_georg_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Georgetown Institute of Politics…

`business.usorg_politics_georg_search.search` · `GET /search` · passed 3/3 live tests, ~423 ms

Search all news and pages on the official website of Georgetown Institute of Politics and Public Service and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"politics"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.usorg_politics_georg_search.search",
  "inputs": {
    "search": "politics",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://politics.georgetown.edu.

