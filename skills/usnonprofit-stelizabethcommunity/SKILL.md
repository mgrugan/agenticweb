# Saint Elizabeth Community

The official website of Saint Elizabeth Community: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://stelizabethcommunity.org
- **API:** https://stelizabethcommunity.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Saint Elizabeth Community

`social.usnonprofit_stelizab_news.search` · `GET /posts` · passed 3/3 live tests, ~827 ms

Latest news, announcements and notices published on the official website of Saint Elizabeth Community, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_stelizab_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Saint Elizabeth Community

`social.usnonprofit_stelizab_pages.search` · `GET /pages` · passed 3/3 live tests, ~2200 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Saint Elizabeth Community.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_stelizab_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Saint Elizabeth Community

`social.usnonprofit_stelizab_search.search` · `GET /search` · passed 3/3 live tests, ~1806 ms

Search all news and pages on the official website of Saint Elizabeth Community and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"newsletter"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_stelizab_search.search",
  "inputs": {
    "search": "newsletter",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://stelizabethcommunity.org.
Publishes llms.txt.

