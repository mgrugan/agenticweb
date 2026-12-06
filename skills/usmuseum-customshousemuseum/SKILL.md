# Clarksville-Montgomery County History Museum

The official website of Clarksville-Montgomery County History Museum (Clarksville, TN): latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://customshousemuseum.org
- **API:** https://customshousemuseum.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Clarksville-Montgomery County History Museum

`places.usmuseum_customshous_news.search` · `GET /posts` · passed 3/3 live tests, ~3338 ms

Latest news, announcements and notices published on the official website of Clarksville-Montgomery County History Museum (Clarksville, TN), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_customshous_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Clarksville-Montgomery County History M…

`places.usmuseum_customshous_pages.search` · `GET /pages` · passed 3/3 live tests, ~1121 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Clarksville-Montgomery County History Museum (Clarksville, TN).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_customshous_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Clarksville-Montgomery County Hi…

`places.usmuseum_customshous_search.search` · `GET /search` · passed 3/3 live tests, ~4984 ms

Search all news and pages on the official website of Clarksville-Montgomery County History Museum (Clarksville, TN) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"crossland"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_customshous_search.search",
  "inputs": {
    "search": "crossland",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://customshousemuseum.org.

