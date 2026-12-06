# Dystonia Medical Research Foundation

The official website of Dystonia Medical Research Foundation: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.dystonia-foundation.org
- **API:** https://www.dystonia-foundation.org/wp-json/wp/v2
- **robots.txt:** 37 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Dystonia Medical Research Foundation

`social.usnonprofit_dystonia_news.search` · `GET /posts` · passed 3/3 live tests, ~3864 ms

Latest news, announcements and notices published on the official website of Dystonia Medical Research Foundation, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_dystonia_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Dystonia Medical Research Foundation

`social.usnonprofit_dystonia_pages.search` · `GET /pages` · passed 3/3 live tests, ~4083 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Dystonia Medical Research Foundation.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_dystonia_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Dystonia Medical Research Founda…

`social.usnonprofit_dystonia_search.search` · `GET /search` · passed 3/3 live tests, ~3423 ms

Search all news and pages on the official website of Dystonia Medical Research Foundation and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"dystonia"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_dystonia_search.search",
  "inputs": {
    "search": "dystonia",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.dystonia-foundation.org.
Publishes llms.txt.

