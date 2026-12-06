# NOAA Center for Earth System Sciences and Remote Sensing Technologies

The official website of NOAA Center for Earth System Sciences and Remote Sensing Technologies: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://www.cessrst.org
- **API:** https://www.cessrst.org/wp-json/wp/v2
- **robots.txt:** 11 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from NOAA Center for Earth System Sciences and …

`business.usorg_cessrst_news.search` · `GET /posts` · passed 3/3 live tests, ~674 ms

Latest news, announcements and notices published on the official website of NOAA Center for Earth System Sciences and Remote Sensing Technologies, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_cessrst_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of NOAA Center for Earth System Sciences a…

`business.usorg_cessrst_pages.search` · `GET /pages` · passed 3/3 live tests, ~1954 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of NOAA Center for Earth System Sciences and Remote Sensing Technologies.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_cessrst_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of NOAA Center for Earth System Sci…

`business.usorg_cessrst_search.search` · `GET /search` · passed 3/3 live tests, ~965 ms

Search all news and pages on the official website of NOAA Center for Earth System Sciences and Remote Sensing Technologies and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"coalition"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.usorg_cessrst_search.search",
  "inputs": {
    "search": "coalition",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.cessrst.org.

