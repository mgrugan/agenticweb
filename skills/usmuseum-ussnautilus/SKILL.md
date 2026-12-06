# Submarine Force Library & Museum

The official website of Submarine Force Library & Museum (Groton, CT): latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://www.ussnautilus.org
- **API:** https://www.ussnautilus.org/wp-json/wp/v2
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Submarine Force Library & Museum

`places.usmuseum_ussnautilus_news.search` · `GET /posts` · passed 3/3 live tests, ~886 ms

Latest news, announcements and notices published on the official website of Submarine Force Library & Museum (Groton, CT), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_ussnautilus_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Submarine Force Library & Museum

`places.usmuseum_ussnautilus_pages.search` · `GET /pages` · passed 3/3 live tests, ~514 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Submarine Force Library & Museum (Groton, CT).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_ussnautilus_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Submarine Force Library & Museum

`places.usmuseum_ussnautilus_search.search` · `GET /search` · passed 3/3 live tests, ~667 ms

Search all news and pages on the official website of Submarine Force Library & Museum (Groton, CT) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"connecticut"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_ussnautilus_search.search",
  "inputs": {
    "search": "connecticut",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.ussnautilus.org.

