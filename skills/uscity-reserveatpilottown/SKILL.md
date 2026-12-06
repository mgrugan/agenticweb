# Reserve at Pilottown

The official website of Reserve at Pilottown: latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://www.reserveatpilottown.com
- **API:** https://www.reserveatpilottown.com/wp-json/wp/v2
- **robots.txt:** 8 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Reserve at Pilottown

`government.uscity_reserveatpilo_news.search` · `GET /posts` · passed 3/3 live tests, ~3614 ms

Latest news, announcements and notices published on the official website of Reserve at Pilottown, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_reserveatpilo_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Reserve at Pilottown

`government.uscity_reserveatpilo_pages.search` · `GET /pages` · passed 3/3 live tests, ~2896 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Reserve at Pilottown.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_reserveatpilo_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Reserve at Pilottown

`government.uscity_reserveatpilo_search.search` · `GET /search` · passed 3/3 live tests, ~2860 ms

Search all news and pages on the official website of Reserve at Pilottown and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"september"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.uscity_reserveatpilo_search.search",
  "inputs": {
    "search": "september",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.reserveatpilottown.com.

