# Lookout Pass Ski and Recreation Area

The official website of Lookout Pass Ski and Recreation Area: latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://skilookout.com
- **API:** https://skilookout.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Lookout Pass Ski and Recreation Area

`government.uscity_skilookout_news.search` · `GET /posts` · passed 3/3 live tests, ~1841 ms

Latest news, announcements and notices published on the official website of Lookout Pass Ski and Recreation Area, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_skilookout_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Lookout Pass Ski and Recreation Area

`government.uscity_skilookout_pages.search` · `GET /pages` · passed 3/3 live tests, ~2094 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Lookout Pass Ski and Recreation Area.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_skilookout_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Lookout Pass Ski and Recreation …

`government.uscity_skilookout_search.search` · `GET /search` · passed 3/3 live tests, ~1167 ms

Search all news and pages on the official website of Lookout Pass Ski and Recreation Area and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"outdoors"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.uscity_skilookout_search.search",
  "inputs": {
    "search": "outdoors",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://skilookout.com.
Publishes llms.txt.

