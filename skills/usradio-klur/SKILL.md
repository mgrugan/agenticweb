# KLUR

The official website of KLUR: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.klur.com
- **API:** https://www.klur.com/wp-json/wp/v2
- **robots.txt:** 12 rules apply, crawl delay 1s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from KLUR

`media.usradio_klur_news.search` · `GET /posts` · passed 3/3 live tests, ~1103 ms

Latest news, announcements and notices published on the official website of KLUR, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_klur_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of KLUR

`media.usradio_klur_pages.search` · `GET /pages` · passed 3/3 live tests, ~1086 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of KLUR.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_klur_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://www.klur.com.

## Not used

- `/search`: failed live test: empty list

