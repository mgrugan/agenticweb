# United Way of Northeast Mississippi

The official website of United Way of Northeast Mississippi: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://unitedwaynems.org
- **API:** https://unitedwaynems.org/wp-json/wp/v2
- **robots.txt:** 5 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from United Way of Northeast Mississippi

`social.usnonprofit_unitedwa_news.search` · `GET /posts` · passed 3/3 live tests, ~1322 ms

Latest news, announcements and notices published on the official website of United Way of Northeast Mississippi, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_unitedwa_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of United Way of Northeast Mississippi

`social.usnonprofit_unitedwa_pages.search` · `GET /pages` · passed 3/3 live tests, ~1804 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of United Way of Northeast Mississippi.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_unitedwa_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of United Way of Northeast Mississippi

`social.usnonprofit_unitedwa_search.search` · `GET /search` · passed 3/3 live tests, ~1571 ms

Search all news and pages on the official website of United Way of Northeast Mississippi and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"methodist"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_unitedwa_search.search",
  "inputs": {
    "search": "methodist",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://unitedwaynems.org.

