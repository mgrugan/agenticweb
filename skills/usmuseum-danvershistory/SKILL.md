# Danvers Historical Society Glen Magna

The official website of Danvers Historical Society Glen Magna (Danvers, MA): latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://www.danvershistory.org
- **API:** https://www.danvershistory.org/wp-json/wp/v2
- **robots.txt:** 0 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Danvers Historical Society Glen Magna

`places.usmuseum_danvershist_news.search` · `GET /posts` · passed 3/3 live tests, ~2016 ms

Latest news, announcements and notices published on the official website of Danvers Historical Society Glen Magna (Danvers, MA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_danvershist_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Danvers Historical Society Glen Magna

`places.usmuseum_danvershist_pages.search` · `GET /pages` · passed 3/3 live tests, ~4337 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Danvers Historical Society Glen Magna (Danvers, MA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_danvershist_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Danvers Historical Society Glen …

`places.usmuseum_danvershist_search.search` · `GET /search` · passed 3/3 live tests, ~2047 ms

Search all news and pages on the official website of Danvers Historical Society Glen Magna (Danvers, MA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"solstice"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_danvershist_search.search",
  "inputs": {
    "search": "solstice",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.danvershistory.org.

