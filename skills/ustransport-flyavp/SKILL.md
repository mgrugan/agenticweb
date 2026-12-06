# Wilkes-Barre/Scranton International Airport

The official website of Wilkes-Barre/Scranton International Airport: latest news and announcements, information pages and site-wide search.

- **Category:** travel
- **Website:** https://flyavp.com
- **API:** https://flyavp.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Wilkes-Barre/Scranton International Airport

`travel.ustransport_flyavp_news.search` · `GET /posts` · passed 3/3 live tests, ~1411 ms

Latest news, announcements and notices published on the official website of Wilkes-Barre/Scranton International Airport, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "travel.ustransport_flyavp_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Wilkes-Barre/Scranton International Air…

`travel.ustransport_flyavp_pages.search` · `GET /pages` · passed 3/3 live tests, ~1169 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Wilkes-Barre/Scranton International Airport.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "travel.ustransport_flyavp_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Wilkes-Barre/Scranton Internatio…

`travel.ustransport_flyavp_search.search` · `GET /search` · passed 3/3 live tests, ~1114 ms

Search all news and pages on the official website of Wilkes-Barre/Scranton International Airport and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"foundation"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "travel.ustransport_flyavp_search.search",
  "inputs": {
    "search": "foundation",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://flyavp.com.

