# Ferry County Historical Society

The official website of Ferry County Historical Society (Republic, WA): latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://www.ferrycountyhs.org
- **API:** https://www.ferrycountyhs.org/wp-json/wp/v2
- **robots.txt:** 0 rules apply, crawl delay 30s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Ferry County Historical Society

`places.usmuseum_ferrycounty_news.search` · `GET /posts` · passed 3/3 live tests, ~3348 ms

Latest news, announcements and notices published on the official website of Ferry County Historical Society (Republic, WA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_ferrycounty_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Ferry County Historical Society

`places.usmuseum_ferrycounty_pages.search` · `GET /pages` · passed 3/3 live tests, ~2114 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Ferry County Historical Society (Republic, WA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_ferrycounty_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Ferry County Historical Society

`places.usmuseum_ferrycounty_search.search` · `GET /search` · passed 3/3 live tests, ~1318 ms

Search all news and pages on the official website of Ferry County Historical Society (Republic, WA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"newsletter"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_ferrycounty_search.search",
  "inputs": {
    "search": "newsletter",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.ferrycountyhs.org.

