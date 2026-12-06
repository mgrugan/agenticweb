# Jacobs & Cushman San Diego Food Bank

The official website of Jacobs & Cushman San Diego Food Bank: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.sandiegofoodbank.org
- **API:** https://www.sandiegofoodbank.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Jacobs & Cushman San Diego Food Bank

`social.usnonprofit_sandiego_news.search` · `GET /posts` · passed 3/3 live tests, ~1901 ms

Latest news, announcements and notices published on the official website of Jacobs & Cushman San Diego Food Bank, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_sandiego_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Jacobs & Cushman San Diego Food Bank

`social.usnonprofit_sandiego_pages.search` · `GET /pages` · passed 3/3 live tests, ~762 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Jacobs & Cushman San Diego Food Bank.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_sandiego_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Jacobs & Cushman San Diego Food …

`social.usnonprofit_sandiego_search.search` · `GET /search` · passed 3/3 live tests, ~1268 ms

Search all news and pages on the official website of Jacobs & Cushman San Diego Food Bank and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"community"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_sandiego_search.search",
  "inputs": {
    "search": "community",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.sandiegofoodbank.org.

