# Framingham History & Natural History Society

The official website of Framingham History & Natural History Society: latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://framinghamhistory.org
- **API:** https://framinghamhistory.org/wp-json/wp/v2
- **robots.txt:** 8 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Framingham History & Natural History Society

`places.usmuseum_framinghamh_news.search` · `GET /posts` · passed 3/3 live tests, ~641 ms

Latest news, announcements and notices published on the official website of Framingham History & Natural History Society, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_framinghamh_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Framingham History & Natural History So…

`places.usmuseum_framinghamh_pages.search` · `GET /pages` · passed 3/3 live tests, ~504 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Framingham History & Natural History Society.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_framinghamh_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Framingham History & Natural His…

`places.usmuseum_framinghamh_search.search` · `GET /search` · passed 3/3 live tests, ~507 ms

Search all news and pages on the official website of Framingham History & Natural History Society and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"president"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_framinghamh_search.search",
  "inputs": {
    "search": "president",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://framinghamhistory.org.

