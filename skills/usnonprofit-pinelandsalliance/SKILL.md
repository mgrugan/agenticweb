# Pinelands Preservation Alliance

The official website of Pinelands Preservation Alliance: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://pinelandsalliance.org
- **API:** https://pinelandsalliance.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Pinelands Preservation Alliance

`social.usnonprofit_pineland_news.search` · `GET /posts` · passed 3/3 live tests, ~1590 ms

Latest news, announcements and notices published on the official website of Pinelands Preservation Alliance, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_pineland_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Pinelands Preservation Alliance

`social.usnonprofit_pineland_pages.search` · `GET /pages` · passed 3/3 live tests, ~952 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Pinelands Preservation Alliance.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_pineland_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Pinelands Preservation Alliance

`social.usnonprofit_pineland_search.search` · `GET /search` · passed 3/3 live tests, ~1263 ms

Search all news and pages on the official website of Pinelands Preservation Alliance and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"restoration"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_pineland_search.search",
  "inputs": {
    "search": "restoration",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://pinelandsalliance.org.
Publishes llms.txt.

