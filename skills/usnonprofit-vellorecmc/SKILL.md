# Vellore Christian Medical College Foundation

The official website of Vellore Christian Medical College Foundation: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.vellorecmc.org
- **API:** https://www.vellorecmc.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Vellore Christian Medical College Foundation

`social.usnonprofit_vellorec_news.search` · `GET /posts` · passed 3/3 live tests, ~1050 ms

Latest news, announcements and notices published on the official website of Vellore Christian Medical College Foundation, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_vellorec_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Vellore Christian Medical College Found…

`social.usnonprofit_vellorec_pages.search` · `GET /pages` · passed 3/3 live tests, ~1130 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Vellore Christian Medical College Foundation.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_vellorec_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Vellore Christian Medical Colleg…

`social.usnonprofit_vellorec_search.search` · `GET /search` · passed 3/3 live tests, ~1141 ms

Search all news and pages on the official website of Vellore Christian Medical College Foundation and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"annual"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_vellorec_search.search",
  "inputs": {
    "search": "annual",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.vellorecmc.org.

