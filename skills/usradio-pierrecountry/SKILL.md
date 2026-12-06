# KLXS-FM

The official website of KLXS-FM: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.pierrecountry.com
- **API:** https://www.pierrecountry.com/wp-json/wp/v2
- **robots.txt:** 12 rules apply, crawl delay 1s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from KLXS-FM

`media.usradio_pierrecountr_news.search` · `GET /posts` · passed 3/3 live tests, ~1050 ms

Latest news, announcements and notices published on the official website of KLXS-FM, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_pierrecountr_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of KLXS-FM

`media.usradio_pierrecountr_pages.search` · `GET /pages` · passed 3/3 live tests, ~1088 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of KLXS-FM.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_pierrecountr_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of KLXS-FM

`media.usradio_pierrecountr_search.search` · `GET /search` · passed 3/3 live tests, ~1084 ms

Search all news and pages on the official website of KLXS-FM and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"topping"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usradio_pierrecountr_search.search",
  "inputs": {
    "search": "topping",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.pierrecountry.com.

