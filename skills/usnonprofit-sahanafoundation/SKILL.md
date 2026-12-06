# Sahana Software Foundation

The official website of Sahana Software Foundation: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.sahanafoundation.org
- **API:** https://www.sahanafoundation.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Sahana Software Foundation

`social.usnonprofit_sahanafo_news.search` · `GET /posts` · passed 3/3 live tests, ~887 ms

Latest news, announcements and notices published on the official website of Sahana Software Foundation, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_sahanafo_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Sahana Software Foundation

`social.usnonprofit_sahanafo_pages.search` · `GET /pages` · passed 3/3 live tests, ~1079 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Sahana Software Foundation.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_sahanafo_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Sahana Software Foundation

`social.usnonprofit_sahanafo_search.search` · `GET /search` · passed 3/3 live tests, ~1002 ms

Search all news and pages on the official website of Sahana Software Foundation and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"recommendations"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_sahanafo_search.search",
  "inputs": {
    "search": "recommendations",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.sahanafoundation.org.
Publishes llms.txt.

