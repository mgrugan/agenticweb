# J. F Maddox Foundation

The official website of J. F Maddox Foundation: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.jfmaddox.org
- **API:** https://www.jfmaddox.org/wp-json/wp/v2
- **robots.txt:** 3 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from J. F Maddox Foundation

`social.usnonprofit_jfmaddox_news.search` · `GET /posts` · passed 3/3 live tests, ~1035 ms

Latest news, announcements and notices published on the official website of J. F Maddox Foundation, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_jfmaddox_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of J. F Maddox Foundation

`social.usnonprofit_jfmaddox_pages.search` · `GET /pages` · passed 3/3 live tests, ~1720 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of J. F Maddox Foundation.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_jfmaddox_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of J. F Maddox Foundation

`social.usnonprofit_jfmaddox_search.search` · `GET /search` · passed 3/3 live tests, ~2671 ms

Search all news and pages on the official website of J. F Maddox Foundation and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"transformational"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_jfmaddox_search.search",
  "inputs": {
    "search": "transformational",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.jfmaddox.org.

