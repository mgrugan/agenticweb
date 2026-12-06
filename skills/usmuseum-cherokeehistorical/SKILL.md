# Cherokee Historical Association

The official website of Cherokee Historical Association (Cherokee, NC): latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://cherokeehistorical.org
- **API:** https://cherokeehistorical.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 5s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Cherokee Historical Association

`places.usmuseum_cherokeehis_news.search` · `GET /posts` · passed 3/3 live tests, ~4854 ms

Latest news, announcements and notices published on the official website of Cherokee Historical Association (Cherokee, NC), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_cherokeehis_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Cherokee Historical Association

`places.usmuseum_cherokeehis_pages.search` · `GET /pages` · passed 3/3 live tests, ~3567 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Cherokee Historical Association (Cherokee, NC).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_cherokeehis_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Cherokee Historical Association

`places.usmuseum_cherokeehis_search.search` · `GET /search` · passed 3/3 live tests, ~2951 ms

Search all news and pages on the official website of Cherokee Historical Association (Cherokee, NC) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"final"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_cherokeehis_search.search",
  "inputs": {
    "search": "final",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://cherokeehistorical.org.

