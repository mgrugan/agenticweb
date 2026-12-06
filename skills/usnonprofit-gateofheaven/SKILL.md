# Gate of Heaven Cemetery

The official website of Gate of Heaven Cemetery: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://gateofheaven.org
- **API:** https://gateofheaven.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Gate of Heaven Cemetery

`social.usnonprofit_gateofhe_news.search` · `GET /posts` · passed 3/3 live tests, ~1498 ms

Latest news, announcements and notices published on the official website of Gate of Heaven Cemetery, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_gateofhe_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Gate of Heaven Cemetery

`social.usnonprofit_gateofhe_pages.search` · `GET /pages` · passed 3/3 live tests, ~1068 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Gate of Heaven Cemetery.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_gateofhe_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Gate of Heaven Cemetery

`social.usnonprofit_gateofhe_search.search` · `GET /search` · passed 3/3 live tests, ~523 ms

Search all news and pages on the official website of Gate of Heaven Cemetery and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"newsletter"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_gateofhe_search.search",
  "inputs": {
    "search": "newsletter",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://gateofheaven.org.

