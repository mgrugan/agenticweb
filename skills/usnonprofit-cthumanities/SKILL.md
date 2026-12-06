# Connecticut Humanities Council

The official website of Connecticut Humanities Council: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://cthumanities.org
- **API:** https://cthumanities.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Connecticut Humanities Council

`social.usnonprofit_cthumani_news.search` · `GET /posts` · passed 3/3 live tests, ~663 ms

Latest news, announcements and notices published on the official website of Connecticut Humanities Council, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_cthumani_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Connecticut Humanities Council

`social.usnonprofit_cthumani_pages.search` · `GET /pages` · passed 3/3 live tests, ~1213 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Connecticut Humanities Council.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_cthumani_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Connecticut Humanities Council

`social.usnonprofit_cthumani_search.search` · `GET /search` · passed 3/3 live tests, ~1257 ms

Search all news and pages on the official website of Connecticut Humanities Council and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"organizations"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_cthumani_search.search",
  "inputs": {
    "search": "organizations",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://cthumanities.org.
Publishes llms.txt.

