# Boston Tea Party Ship And Museum

The official website of Boston Tea Party Ship And Museum (Boston, MA): latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://www.bostonteapartyship.com
- **API:** https://www.bostonteapartyship.com/wp-json/wp/v2
- **robots.txt:** 13 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Boston Tea Party Ship And Museum

`places.usmuseum_bostonteapa_news.search` · `GET /posts` · passed 3/3 live tests, ~5540 ms

Latest news, announcements and notices published on the official website of Boston Tea Party Ship And Museum (Boston, MA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_bostonteapa_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Boston Tea Party Ship And Museum

`places.usmuseum_bostonteapa_pages.search` · `GET /pages` · passed 3/3 live tests, ~3822 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Boston Tea Party Ship And Museum (Boston, MA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_bostonteapa_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Boston Tea Party Ship And Museum

`places.usmuseum_bostonteapa_search.search` · `GET /search` · passed 3/3 live tests, ~1647 ms

Search all news and pages on the official website of Boston Tea Party Ship And Museum (Boston, MA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"anniversary"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_bostonteapa_search.search",
  "inputs": {
    "search": "anniversary",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.bostonteapartyship.com.
Publishes llms.txt.

