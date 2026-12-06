# Blue Earth County Historical Society

The official website of Blue Earth County Historical Society: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://blueearthcountyhistory.com
- **API:** https://blueearthcountyhistory.com/wp-json/wp/v2
- **robots.txt:** 18 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Blue Earth County Historical Society

`social.usnonprofit_blueeart_news.search` · `GET /posts` · passed 3/3 live tests, ~2430 ms

Latest news, announcements and notices published on the official website of Blue Earth County Historical Society, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_blueeart_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Blue Earth County Historical Society

`social.usnonprofit_blueeart_pages.search` · `GET /pages` · passed 3/3 live tests, ~3074 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Blue Earth County Historical Society.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_blueeart_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Blue Earth County Historical Soc…

`social.usnonprofit_blueeart_search.search` · `GET /search` · passed 3/3 live tests, ~3363 ms

Search all news and pages on the official website of Blue Earth County Historical Society and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"cemetery"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_blueeart_search.search",
  "inputs": {
    "search": "cemetery",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://blueearthcountyhistory.com.

