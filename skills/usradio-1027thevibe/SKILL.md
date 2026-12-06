# KBBQ-FM

The official website of KBBQ-FM: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.1027thevibe.com
- **API:** https://www.1027thevibe.com/wp-json/wp/v2
- **robots.txt:** 12 rules apply, crawl delay 1s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from KBBQ-FM

`media.usradio_1027thevibe_news.search` · `GET /posts` · passed 3/3 live tests, ~1118 ms

Latest news, announcements and notices published on the official website of KBBQ-FM, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_1027thevibe_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of KBBQ-FM

`media.usradio_1027thevibe_pages.search` · `GET /pages` · passed 3/3 live tests, ~837 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of KBBQ-FM.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_1027thevibe_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://www.1027thevibe.com.

## Not used

- `/search`: failed live test: empty list

