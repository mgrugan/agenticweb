# Fisher Center for Alzheimer's Research Foundation

The official website of Fisher Center for Alzheimer's Research Foundation: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.alzinfo.org
- **API:** https://www.alzinfo.org/wp-json/wp/v2
- **robots.txt:** 4 rules apply, crawl delay 30s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Fisher Center for Alzheimer's Research Fou…

`social.usnonprofit_alzinfo_news.search` · `GET /posts` · passed 3/3 live tests, ~1493 ms

Latest news, announcements and notices published on the official website of Fisher Center for Alzheimer's Research Foundation, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_alzinfo_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Fisher Center for Alzheimer's Research …

`social.usnonprofit_alzinfo_pages.search` · `GET /pages` · passed 3/3 live tests, ~2567 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Fisher Center for Alzheimer's Research Foundation.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_alzinfo_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Fisher Center for Alzheimer's Re…

`social.usnonprofit_alzinfo_search.search` · `GET /search` · passed 3/3 live tests, ~3911 ms

Search all news and pages on the official website of Fisher Center for Alzheimer's Research Foundation and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"persistent"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_alzinfo_search.search",
  "inputs": {
    "search": "persistent",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.alzinfo.org.

