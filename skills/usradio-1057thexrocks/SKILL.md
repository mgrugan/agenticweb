# WIXO

The official website of WIXO: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://1057thexrocks.com
- **API:** https://1057thexrocks.com/wp-json/wp/v2
- **robots.txt:** 12 rules apply, crawl delay 1s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from WIXO

`media.usradio_1057thexrock_news.search` · `GET /posts` · passed 3/3 live tests, ~1108 ms

Latest news, announcements and notices published on the official website of WIXO, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_1057thexrock_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of WIXO

`media.usradio_1057thexrock_pages.search` · `GET /pages` · passed 3/3 live tests, ~565 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of WIXO.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_1057thexrock_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://1057thexrocks.com.

## Not used

- `/search`: failed live test: empty list

