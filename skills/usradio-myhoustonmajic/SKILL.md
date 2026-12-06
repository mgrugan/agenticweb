# KMJQ

The official website of KMJQ: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://myhoustonmajic.com
- **API:** https://myhoustonmajic.com/wp-json/wp/v2
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from KMJQ

`media.usradio_myhoustonmaj_news.search` · `GET /posts` · passed 3/3 live tests, ~1751 ms

Latest news, announcements and notices published on the official website of KMJQ, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_myhoustonmaj_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of KMJQ

`media.usradio_myhoustonmaj_search.search` · `GET /search` · passed 3/3 live tests, ~1063 ms

Search all news and pages on the official website of KMJQ and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"excellence"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usradio_myhoustonmaj_search.search",
  "inputs": {
    "search": "excellence",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://myhoustonmajic.com.

## Not used

- `/pages`: failed live test: HTTP 403

