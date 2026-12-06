# Little Sisters of the Assumption Family Health Service

The official website of Little Sisters of the Assumption Family Health Service: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://littlesistersfamily.org
- **API:** https://littlesistersfamily.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Little Sisters of the Assumption Family He…

`social.usnonprofit_littlesi_news.search` · `GET /posts` · passed 3/3 live tests, ~1165 ms

Latest news, announcements and notices published on the official website of Little Sisters of the Assumption Family Health Service, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_littlesi_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Little Sisters of the Assumption Family…

`social.usnonprofit_littlesi_pages.search` · `GET /pages` · passed 3/3 live tests, ~907 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Little Sisters of the Assumption Family Health Service.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_littlesi_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Little Sisters of the Assumption…

`social.usnonprofit_littlesi_search.search` · `GET /search` · passed 3/3 live tests, ~846 ms

Search all news and pages on the official website of Little Sisters of the Assumption Family Health Service and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"spirit"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_littlesi_search.search",
  "inputs": {
    "search": "spirit",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://littlesistersfamily.org.

