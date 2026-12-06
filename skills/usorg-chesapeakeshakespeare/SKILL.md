# The Chesapeake Shakespeare Company

The official website of The Chesapeake Shakespeare Company: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://www.chesapeakeshakespeare.com
- **API:** https://www.chesapeakeshakespeare.com/wp-json/wp/v2
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The Chesapeake Shakespeare Company

`business.usorg_chesapeakeshak_news.search` · `GET /posts` · passed 3/3 live tests, ~2568 ms

Latest news, announcements and notices published on the official website of The Chesapeake Shakespeare Company, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_chesapeakeshak_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The Chesapeake Shakespeare Company

`business.usorg_chesapeakeshak_pages.search` · `GET /pages` · passed 3/3 live tests, ~1011 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The Chesapeake Shakespeare Company.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_chesapeakeshak_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The Chesapeake Shakespeare Company

`business.usorg_chesapeakeshak_search.search` · `GET /search` · passed 3/3 live tests, ~1266 ms

Search all news and pages on the official website of The Chesapeake Shakespeare Company and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"shakespeare"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.usorg_chesapeakeshak_search.search",
  "inputs": {
    "search": "shakespeare",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.chesapeakeshakespeare.com.

