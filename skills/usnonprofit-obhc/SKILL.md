# Oklahoma Baptist Homes for Children

The official website of Oklahoma Baptist Homes for Children: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.obhc.org
- **API:** https://www.obhc.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Oklahoma Baptist Homes for Children

`social.usnonprofit_obhc_news.search` · `GET /posts` · passed 3/3 live tests, ~812 ms

Latest news, announcements and notices published on the official website of Oklahoma Baptist Homes for Children, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_obhc_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Oklahoma Baptist Homes for Children

`social.usnonprofit_obhc_pages.search` · `GET /pages` · passed 3/3 live tests, ~667 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Oklahoma Baptist Homes for Children.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_obhc_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Oklahoma Baptist Homes for Children

`social.usnonprofit_obhc_search.search` · `GET /search` · passed 3/3 live tests, ~474 ms

Search all news and pages on the official website of Oklahoma Baptist Homes for Children and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"residential"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_obhc_search.search",
  "inputs": {
    "search": "residential",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.obhc.org.
Publishes llms.txt.

