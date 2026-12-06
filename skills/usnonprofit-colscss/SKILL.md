# Catholic Social Services of Columbus

The official website of Catholic Social Services of Columbus: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://colscss.org
- **API:** https://colscss.org/wp-json/wp/v2
- **robots.txt:** 8 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Catholic Social Services of Columbus

`social.usnonprofit_colscss_news.search` · `GET /posts` · passed 3/3 live tests, ~918 ms

Latest news, announcements and notices published on the official website of Catholic Social Services of Columbus, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_colscss_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Catholic Social Services of Columbus

`social.usnonprofit_colscss_pages.search` · `GET /pages` · passed 3/3 live tests, ~916 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Catholic Social Services of Columbus.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_colscss_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Catholic Social Services of Colu…

`social.usnonprofit_colscss_search.search` · `GET /search` · passed 3/3 live tests, ~699 ms

Search all news and pages on the official website of Catholic Social Services of Columbus and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"powerful"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_colscss_search.search",
  "inputs": {
    "search": "powerful",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://colscss.org.

