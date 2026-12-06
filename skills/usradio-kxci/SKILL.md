# KXCI

The official website of KXCI: latest news and announcements, information pages and site-wide search.

- **Category:** media
- **Website:** https://kxci.org
- **API:** https://kxci.org/wp-json/wp/v2
- **robots.txt:** 7 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from KXCI

`media.usradio_kxci_news.search` · `GET /posts` · passed 3/3 live tests, ~3458 ms

Latest news, announcements and notices published on the official website of KXCI, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_kxci_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of KXCI

`media.usradio_kxci_pages.search` · `GET /pages` · passed 3/3 live tests, ~4590 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of KXCI.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "media.usradio_kxci_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of KXCI

`media.usradio_kxci_search.search` · `GET /search` · passed 3/3 live tests, ~3931 ms

Search all news and pages on the official website of KXCI and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"presents"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "media.usradio_kxci_search.search",
  "inputs": {
    "search": "presents",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://kxci.org.

