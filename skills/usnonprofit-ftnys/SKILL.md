# Families Together in New York State

The official website of Families Together in New York State: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.ftnys.org
- **API:** https://www.ftnys.org/wp-json/wp/v2
- **robots.txt:** 35 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Families Together in New York State

`social.usnonprofit_ftnys_news.search` · `GET /posts` · passed 3/3 live tests, ~3790 ms

Latest news, announcements and notices published on the official website of Families Together in New York State, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ftnys_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Families Together in New York State

`social.usnonprofit_ftnys_pages.search` · `GET /pages` · passed 3/3 live tests, ~3542 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Families Together in New York State.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ftnys_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Families Together in New York State

`social.usnonprofit_ftnys_search.search` · `GET /search` · passed 3/3 live tests, ~4075 ms

Search all news and pages on the official website of Families Together in New York State and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"description"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_ftnys_search.search",
  "inputs": {
    "search": "description",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.ftnys.org.

