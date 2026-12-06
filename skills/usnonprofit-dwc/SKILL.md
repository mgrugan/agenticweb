# Diocese of Wheeling–Charleston

The official website of Diocese of Wheeling–Charleston: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.dwc.org
- **API:** https://www.dwc.org/wp-json/wp/v2
- **robots.txt:** 17 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Diocese of Wheeling–Charleston

`social.usnonprofit_dwc_news.search` · `GET /posts` · passed 3/3 live tests, ~843 ms

Latest news, announcements and notices published on the official website of Diocese of Wheeling–Charleston, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_dwc_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Diocese of Wheeling–Charleston

`social.usnonprofit_dwc_pages.search` · `GET /pages` · passed 3/3 live tests, ~1202 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Diocese of Wheeling–Charleston.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_dwc_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Diocese of Wheeling–Charleston

`social.usnonprofit_dwc_search.search` · `GET /search` · passed 3/3 live tests, ~1146 ms

Search all news and pages on the official website of Diocese of Wheeling–Charleston and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"appointments"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_dwc_search.search",
  "inputs": {
    "search": "appointments",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.dwc.org.

