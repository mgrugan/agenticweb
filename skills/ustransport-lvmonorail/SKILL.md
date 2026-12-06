# Las Vegas Monorail

The official website of Las Vegas Monorail: latest news and announcements, information pages and site-wide search.

- **Category:** travel
- **Website:** https://www.lvmonorail.com
- **API:** https://www.lvmonorail.com/wp-json/wp/v2
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Las Vegas Monorail

`travel.ustransport_lvmonora_news.search` · `GET /posts` · passed 3/3 live tests, ~1403 ms

Latest news, announcements and notices published on the official website of Las Vegas Monorail, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "travel.ustransport_lvmonora_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Las Vegas Monorail

`travel.ustransport_lvmonora_pages.search` · `GET /pages` · passed 3/3 live tests, ~406 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Las Vegas Monorail.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "travel.ustransport_lvmonora_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Las Vegas Monorail

`travel.ustransport_lvmonora_search.search` · `GET /search` · passed 3/3 live tests, ~383 ms

Search all news and pages on the official website of Las Vegas Monorail and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"vegas"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "travel.ustransport_lvmonora_search.search",
  "inputs": {
    "search": "vegas",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.lvmonorail.com.

