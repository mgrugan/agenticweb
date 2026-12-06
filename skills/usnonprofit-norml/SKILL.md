# National Organization for the Reform of Marijuana Laws

The official website of National Organization for the Reform of Marijuana Laws: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://norml.org
- **API:** https://norml.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from National Organization for the Reform of Ma…

`social.usnonprofit_norml_news.search` · `GET /posts` · passed 3/3 live tests, ~2106 ms

Latest news, announcements and notices published on the official website of National Organization for the Reform of Marijuana Laws, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_norml_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of National Organization for the Reform of…

`social.usnonprofit_norml_pages.search` · `GET /pages` · passed 3/3 live tests, ~1743 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of National Organization for the Reform of Marijuana Laws.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_norml_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of National Organization for the Re…

`social.usnonprofit_norml_search.search` · `GET /search` · passed 3/3 live tests, ~1485 ms

Search all news and pages on the official website of National Organization for the Reform of Marijuana Laws and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"providers"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_norml_search.search",
  "inputs": {
    "search": "providers",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://norml.org.
Publishes llms.txt.

