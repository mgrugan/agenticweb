# Type Investigations

The official website of Type Investigations: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.typeinvestigations.org
- **API:** https://www.typeinvestigations.org/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Type Investigations

`social.usnonprofit_typeinve_news.search` · `GET /posts` · passed 3/3 live tests, ~1342 ms

Latest news, announcements and notices published on the official website of Type Investigations, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_typeinve_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Type Investigations

`social.usnonprofit_typeinve_pages.search` · `GET /pages` · passed 3/3 live tests, ~1105 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Type Investigations.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_typeinve_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Type Investigations

`social.usnonprofit_typeinve_search.search` · `GET /search` · passed 3/3 live tests, ~2572 ms

Search all news and pages on the official website of Type Investigations and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"investigations"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_typeinve_search.search",
  "inputs": {
    "search": "investigations",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.typeinvestigations.org.

