# Pediatric Infectious Diseases Society

The official website of Pediatric Infectious Diseases Society: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.pids.org
- **API:** https://www.pids.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Pediatric Infectious Diseases Society

`social.usnonprofit_pids_news.search` · `GET /posts` · passed 3/3 live tests, ~709 ms

Latest news, announcements and notices published on the official website of Pediatric Infectious Diseases Society, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_pids_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Pediatric Infectious Diseases Society

`social.usnonprofit_pids_pages.search` · `GET /pages` · passed 3/3 live tests, ~939 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Pediatric Infectious Diseases Society.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_pids_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Pediatric Infectious Diseases So…

`social.usnonprofit_pids_search.search` · `GET /search` · passed 3/3 live tests, ~1935 ms

Search all news and pages on the official website of Pediatric Infectious Diseases Society and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"infectious"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_pids_search.search",
  "inputs": {
    "search": "infectious",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.pids.org.

