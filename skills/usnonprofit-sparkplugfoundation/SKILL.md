# Sparkplug Foundation

The official website of Sparkplug Foundation: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.sparkplugfoundation.org
- **API:** https://www.sparkplugfoundation.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Sparkplug Foundation

`social.usnonprofit_sparkplu_news.search` · `GET /posts` · passed 3/3 live tests, ~510 ms

Latest news, announcements and notices published on the official website of Sparkplug Foundation, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_sparkplu_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Sparkplug Foundation

`social.usnonprofit_sparkplu_pages.search` · `GET /pages` · passed 3/3 live tests, ~570 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Sparkplug Foundation.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_sparkplu_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Sparkplug Foundation

`social.usnonprofit_sparkplu_search.search` · `GET /search` · passed 3/3 live tests, ~1528 ms

Search all news and pages on the official website of Sparkplug Foundation and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"preparation"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_sparkplu_search.search",
  "inputs": {
    "search": "preparation",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.sparkplugfoundation.org.

