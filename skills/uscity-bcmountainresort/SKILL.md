# Bear Creek Ski and Recreation Area

The official website of Bear Creek Ski and Recreation Area: latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://www.bcmountainresort.com
- **API:** https://www.bcmountainresort.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Bear Creek Ski and Recreation Area

`government.uscity_bcmountainres_news.search` · `GET /posts` · passed 3/3 live tests, ~919 ms

Latest news, announcements and notices published on the official website of Bear Creek Ski and Recreation Area, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_bcmountainres_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Bear Creek Ski and Recreation Area

`government.uscity_bcmountainres_pages.search` · `GET /pages` · passed 3/3 live tests, ~1794 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Bear Creek Ski and Recreation Area.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_bcmountainres_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Bear Creek Ski and Recreation Area

`government.uscity_bcmountainres_search.search` · `GET /search` · passed 3/3 live tests, ~1703 ms

Search all news and pages on the official website of Bear Creek Ski and Recreation Area and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"complete"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.uscity_bcmountainres_search.search",
  "inputs": {
    "search": "complete",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.bcmountainresort.com.

