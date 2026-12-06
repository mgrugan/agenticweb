# Clinton County Historical Society And Museum

The official website of Clinton County Historical Society And Museum (Lock Haven, PA): latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://clintoncountyhistory.org
- **API:** https://clintoncountyhistory.org/wp-json/wp/v2
- **robots.txt:** 8 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Clinton County Historical Society And Museum

`places.usmuseum_clintoncoun_news.search` · `GET /posts` · passed 3/3 live tests, ~3447 ms

Latest news, announcements and notices published on the official website of Clinton County Historical Society And Museum (Lock Haven, PA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_clintoncoun_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Clinton County Historical Society And M…

`places.usmuseum_clintoncoun_pages.search` · `GET /pages` · passed 3/3 live tests, ~5258 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Clinton County Historical Society And Museum (Lock Haven, PA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_clintoncoun_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Clinton County Historical Societ…

`places.usmuseum_clintoncoun_search.search` · `GET /search` · passed 3/3 live tests, ~1805 ms

Search all news and pages on the official website of Clinton County Historical Society And Museum (Lock Haven, PA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"huber"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_clintoncoun_search.search",
  "inputs": {
    "search": "huber",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://clintoncountyhistory.org.

