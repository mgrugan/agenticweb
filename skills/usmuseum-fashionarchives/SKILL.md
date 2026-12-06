# Shippensburg University Fashion Archives And Museum

The official website of Shippensburg University Fashion Archives And Museum: latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://fashionarchives.org
- **API:** https://fashionarchives.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Shippensburg University Fashion Archives A…

`places.usmuseum_fashionarch_news.search` · `GET /posts` · passed 3/3 live tests, ~1126 ms

Latest news, announcements and notices published on the official website of Shippensburg University Fashion Archives And Museum, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_fashionarch_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Shippensburg University Fashion Archive…

`places.usmuseum_fashionarch_pages.search` · `GET /pages` · passed 3/3 live tests, ~2241 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Shippensburg University Fashion Archives And Museum.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_fashionarch_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Shippensburg University Fashion …

`places.usmuseum_fashionarch_search.search` · `GET /search` · passed 3/3 live tests, ~2079 ms

Search all news and pages on the official website of Shippensburg University Fashion Archives And Museum and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"exhibit"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_fashionarch_search.search",
  "inputs": {
    "search": "exhibit",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://fashionarchives.org.

