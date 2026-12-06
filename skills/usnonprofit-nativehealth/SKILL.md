# Native American Health Center

The official website of Native American Health Center: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.nativehealth.org
- **API:** https://www.nativehealth.org/wp-json/wp/v2
- **robots.txt:** 0 rules apply, crawl delay 30s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Native American Health Center

`social.usnonprofit_nativehe_news.search` · `GET /posts` · passed 3/3 live tests, ~2844 ms

Latest news, announcements and notices published on the official website of Native American Health Center, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_nativehe_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Native American Health Center

`social.usnonprofit_nativehe_pages.search` · `GET /pages` · passed 3/3 live tests, ~4099 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Native American Health Center.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_nativehe_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Native American Health Center

`social.usnonprofit_nativehe_search.search` · `GET /search` · passed 3/3 live tests, ~3018 ms

Search all news and pages on the official website of Native American Health Center and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"celebrating"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_nativehe_search.search",
  "inputs": {
    "search": "celebrating",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.nativehealth.org.

