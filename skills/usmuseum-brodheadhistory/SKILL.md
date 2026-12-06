# Brodhead Historical Society

The official website of Brodhead Historical Society (Brodhead, WI): latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://www.brodheadhistory.org
- **API:** https://www.brodheadhistory.org/wp-json/wp/v2
- **robots.txt:** 8 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Brodhead Historical Society

`places.usmuseum_brodheadhis_news.search` · `GET /posts` · passed 3/3 live tests, ~3930 ms

Latest news, announcements and notices published on the official website of Brodhead Historical Society (Brodhead, WI), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_brodheadhis_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Brodhead Historical Society

`places.usmuseum_brodheadhis_pages.search` · `GET /pages` · passed 3/3 live tests, ~5689 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Brodhead Historical Society (Brodhead, WI).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_brodheadhis_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Brodhead Historical Society

`places.usmuseum_brodheadhis_search.search` · `GET /search` · passed 3/3 live tests, ~7438 ms

Search all news and pages on the official website of Brodhead Historical Society (Brodhead, WI) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"coincidence"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_brodheadhis_search.search",
  "inputs": {
    "search": "coincidence",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.brodheadhistory.org.

