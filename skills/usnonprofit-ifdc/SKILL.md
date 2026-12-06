# International Fertilizer Development Center

The official website of International Fertilizer Development Center: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://ifdc.org
- **API:** https://ifdc.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from International Fertilizer Development Center

`social.usnonprofit_ifdc_news.search` · `GET /posts` · passed 3/3 live tests, ~1001 ms

Latest news, announcements and notices published on the official website of International Fertilizer Development Center, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ifdc_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of International Fertilizer Development Ce…

`social.usnonprofit_ifdc_pages.search` · `GET /pages` · passed 3/3 live tests, ~800 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of International Fertilizer Development Center.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ifdc_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of International Fertilizer Develop…

`social.usnonprofit_ifdc_search.search` · `GET /search` · passed 3/3 live tests, ~1417 ms

Search all news and pages on the official website of International Fertilizer Development Center and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"restoring"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_ifdc_search.search",
  "inputs": {
    "search": "restoring",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://ifdc.org.

