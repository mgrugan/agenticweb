# Denver Public Library Friends Foundation

The official website of Denver Public Library Friends Foundation: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.dplfriends.org
- **API:** https://www.dplfriends.org/wp-json/wp/v2
- **robots.txt:** 14 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Denver Public Library Friends Foundation

`social.usnonprofit_dplfrien_news.search` · `GET /posts` · passed 3/3 live tests, ~2331 ms

Latest news, announcements and notices published on the official website of Denver Public Library Friends Foundation, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_dplfrien_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Denver Public Library Friends Foundation

`social.usnonprofit_dplfrien_pages.search` · `GET /pages` · passed 3/3 live tests, ~2553 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Denver Public Library Friends Foundation.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_dplfrien_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Denver Public Library Friends Fo…

`social.usnonprofit_dplfrien_search.search` · `GET /search` · passed 3/3 live tests, ~1999 ms

Search all news and pages on the official website of Denver Public Library Friends Foundation and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"underkofler"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_dplfrien_search.search",
  "inputs": {
    "search": "underkofler",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.dplfriends.org.

