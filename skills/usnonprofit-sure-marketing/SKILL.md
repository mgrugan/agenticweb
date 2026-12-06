# Sure Marketing

The official website of Sure Marketing: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://sure.marketing
- **API:** https://sure.marketing/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Sure Marketing

`social.usnonprofit_sure_mar_news.search` · `GET /posts` · passed 3/3 live tests, ~2172 ms

Latest news, announcements and notices published on the official website of Sure Marketing, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_sure_mar_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Sure Marketing

`social.usnonprofit_sure_mar_pages.search` · `GET /pages` · passed 3/3 live tests, ~1674 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Sure Marketing.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_sure_mar_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Sure Marketing

`social.usnonprofit_sure_mar_search.search` · `GET /search` · passed 3/3 live tests, ~1214 ms

Search all news and pages on the official website of Sure Marketing and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"resonates"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_sure_mar_search.search",
  "inputs": {
    "search": "resonates",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://sure.marketing.

