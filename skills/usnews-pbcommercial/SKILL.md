# Pine Bluff Commercial

The official website of Pine Bluff Commercial: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://pbcommercial.com
- **API:** https://pbcommercial.com/wp-json/wp/v2
- **robots.txt:** 7 rules apply, crawl delay 5s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Pine Bluff Commercial

`media.usnews_pbcommercial_news.search` · `GET /posts` · passed 3/3 live tests, ~334 ms

Latest news, announcements and notices published on the official website of Pine Bluff Commercial, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_pbcommercial_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Pine Bluff Commercial

`media.usnews_pbcommercial_pages.search` · `GET /pages` · passed 3/3 live tests, ~295 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Pine Bluff Commercial.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usnews_pbcommercial_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Pine Bluff Commercial

`media.usnews_pbcommercial_search.search` · `GET /search` · passed 3/3 live tests, ~2200 ms

Search all news and pages on the official website of Pine Bluff Commercial and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"firefighters"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usnews_pbcommercial_search.search",
  "inputs": {
    "search": "firefighters",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://pbcommercial.com.

