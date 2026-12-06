# Kenny Leon's True Colors Theatre Company

The official website of Kenny Leon's True Colors Theatre Company: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://truecolorstheatre.org
- **API:** https://truecolorstheatre.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Kenny Leon's True Colors Theatre Company

`social.usnonprofit_truecolo_news.search` · `GET /posts` · passed 3/3 live tests, ~1590 ms

Latest news, announcements and notices published on the official website of Kenny Leon's True Colors Theatre Company, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_truecolo_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Kenny Leon's True Colors Theatre Company

`social.usnonprofit_truecolo_pages.search` · `GET /pages` · passed 3/3 live tests, ~1506 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Kenny Leon's True Colors Theatre Company.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_truecolo_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Kenny Leon's True Colors Theatre…

`social.usnonprofit_truecolo_search.search` · `GET /search` · passed 3/3 live tests, ~1371 ms

Search all news and pages on the official website of Kenny Leon's True Colors Theatre Company and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"performance"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_truecolo_search.search",
  "inputs": {
    "search": "performance",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://truecolorstheatre.org.
Publishes llms.txt.

