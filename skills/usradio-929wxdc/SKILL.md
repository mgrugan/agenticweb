# WXDC

The official website of WXDC: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://929wxdc.com
- **API:** https://929wxdc.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from WXDC

`media.usradio_929wxdc_news.search` · `GET /posts` · passed 3/3 live tests, ~2437 ms

Latest news, announcements and notices published on the official website of WXDC, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_929wxdc_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of WXDC

`media.usradio_929wxdc_pages.search` · `GET /pages` · passed 3/3 live tests, ~2897 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of WXDC.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_929wxdc_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of WXDC

`media.usradio_929wxdc_search.search` · `GET /search` · passed 3/3 live tests, ~1821 ms

Search all news and pages on the official website of WXDC and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"bargains"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usradio_929wxdc_search.search",
  "inputs": {
    "search": "bargains",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://929wxdc.com.

