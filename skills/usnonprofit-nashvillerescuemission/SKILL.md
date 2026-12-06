# Nashville Rescue Mission

The official website of Nashville Rescue Mission: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://nashvillerescuemission.org
- **API:** https://nashvillerescuemission.org/wp-json/wp/v2
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Nashville Rescue Mission

`social.usnonprofit_nashvill_news.search` · `GET /posts` · passed 3/3 live tests, ~1088 ms

Latest news, announcements and notices published on the official website of Nashville Rescue Mission, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_nashvill_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Nashville Rescue Mission

`social.usnonprofit_nashvill_pages.search` · `GET /pages` · passed 3/3 live tests, ~1994 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Nashville Rescue Mission.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_nashvill_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Nashville Rescue Mission

`social.usnonprofit_nashvill_search.search` · `GET /search` · passed 3/3 live tests, ~1602 ms

Search all news and pages on the official website of Nashville Rescue Mission and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"thanksgiving"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_nashvill_search.search",
  "inputs": {
    "search": "thanksgiving",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://nashvillerescuemission.org.

