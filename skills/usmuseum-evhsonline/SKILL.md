# Etowah Valley Historical Society

The official website of Etowah Valley Historical Society (Cartersville, GA): latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://evhsonline.org
- **API:** https://evhsonline.org/wp-json/wp/v2
- **robots.txt:** 7 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Etowah Valley Historical Society

`places.usmuseum_evhsonline_news.search` · `GET /posts` · passed 3/3 live tests, ~1854 ms

Latest news, announcements and notices published on the official website of Etowah Valley Historical Society (Cartersville, GA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_evhsonline_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Etowah Valley Historical Society

`places.usmuseum_evhsonline_pages.search` · `GET /pages` · passed 3/3 live tests, ~3729 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Etowah Valley Historical Society (Cartersville, GA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_evhsonline_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Etowah Valley Historical Society

`places.usmuseum_evhsonline_search.search` · `GET /search` · passed 3/3 live tests, ~901 ms

Search all news and pages on the official website of Etowah Valley Historical Society (Cartersville, GA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"richard"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_evhsonline_search.search",
  "inputs": {
    "search": "richard",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://evhsonline.org.
Publishes llms.txt.

