# KEHK

The official website of KEHK: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://www.starfm1023.com
- **API:** https://www.starfm1023.com/wp-json/wp/v2
- **robots.txt:** 12 rules apply, crawl delay 1s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from KEHK

`media.usradio_starfm1023_news.search` · `GET /posts` · passed 3/3 live tests, ~1128 ms

Latest news, announcements and notices published on the official website of KEHK, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_starfm1023_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of KEHK

`media.usradio_starfm1023_pages.search` · `GET /pages` · passed 3/3 live tests, ~1116 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of KEHK.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_starfm1023_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://www.starfm1023.com.

## Not used

- `/search`: failed live test: empty list

