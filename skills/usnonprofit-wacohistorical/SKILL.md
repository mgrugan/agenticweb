# Washington County Historical Society, Georgia

The official website of Washington County Historical Society, Georgia: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://wacohistorical.org
- **API:** https://wacohistorical.org/wp-json/wp/v2
- **robots.txt:** 21 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Washington County Historical Society, Georgia

`social.usnonprofit_wacohist_news.search` · `GET /posts` · passed 3/3 live tests, ~1744 ms

Latest news, announcements and notices published on the official website of Washington County Historical Society, Georgia, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_wacohist_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Washington County Historical Society, G…

`social.usnonprofit_wacohist_pages.search` · `GET /pages` · passed 3/3 live tests, ~1108 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Washington County Historical Society, Georgia.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_wacohist_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Washington County Historical Soc…

`social.usnonprofit_wacohist_search.search` · `GET /search` · passed 3/3 live tests, ~1144 ms

Search all news and pages on the official website of Washington County Historical Society, Georgia and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"sandersville"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_wacohist_search.search",
  "inputs": {
    "search": "sandersville",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://wacohistorical.org.

