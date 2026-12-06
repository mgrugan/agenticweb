# EcoPeace Middle East

The official website of EcoPeace Middle East: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://ecopeaceme.org
- **API:** https://ecopeaceme.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from EcoPeace Middle East

`social.usnonprofit_ecopeace_news.search` · `GET /posts` · passed 3/3 live tests, ~991 ms

Latest news, announcements and notices published on the official website of EcoPeace Middle East, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ecopeace_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of EcoPeace Middle East

`social.usnonprofit_ecopeace_pages.search` · `GET /pages` · passed 3/3 live tests, ~1525 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of EcoPeace Middle East.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ecopeace_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of EcoPeace Middle East

`social.usnonprofit_ecopeace_search.search` · `GET /search` · passed 3/3 live tests, ~1118 ms

Search all news and pages on the official website of EcoPeace Middle East and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"feasibility"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_ecopeace_search.search",
  "inputs": {
    "search": "feasibility",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://ecopeaceme.org.

