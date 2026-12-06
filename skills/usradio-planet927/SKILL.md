# WCMI-FM

The official website of WCMI-FM: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.planet927.com
- **API:** https://www.planet927.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from WCMI-FM

`media.usradio_planet927_news.search` · `GET /posts` · passed 3/3 live tests, ~2493 ms

Latest news, announcements and notices published on the official website of WCMI-FM, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_planet927_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of WCMI-FM

`media.usradio_planet927_pages.search` · `GET /pages` · passed 3/3 live tests, ~1163 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of WCMI-FM.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_planet927_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of WCMI-FM

`media.usradio_planet927_search.search` · `GET /search` · passed 3/3 live tests, ~1867 ms

Search all news and pages on the official website of WCMI-FM and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"sweepstakes"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usradio_planet927_search.search",
  "inputs": {
    "search": "sweepstakes",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.planet927.com.

