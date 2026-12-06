# Cerebral Palsy Alliance Research Foundation

The official website of Cerebral Palsy Alliance Research Foundation: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://cparf.org
- **API:** https://cparf.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Cerebral Palsy Alliance Research Foundation

`social.usnonprofit_cparf_news.search` · `GET /posts` · passed 3/3 live tests, ~684 ms

Latest news, announcements and notices published on the official website of Cerebral Palsy Alliance Research Foundation, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_cparf_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Cerebral Palsy Alliance Research Founda…

`social.usnonprofit_cparf_pages.search` · `GET /pages` · passed 3/3 live tests, ~604 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Cerebral Palsy Alliance Research Foundation.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_cparf_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Cerebral Palsy Alliance Research…

`social.usnonprofit_cparf_search.search` · `GET /search` · passed 3/3 live tests, ~1128 ms

Search all news and pages on the official website of Cerebral Palsy Alliance Research Foundation and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"england"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_cparf_search.search",
  "inputs": {
    "search": "england",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://cparf.org.

