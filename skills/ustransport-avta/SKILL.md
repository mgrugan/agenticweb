# Antelope Valley Transit Authority

The official website of Antelope Valley Transit Authority: latest news and announcements, information pages and site-wide search.

- **Category:** travel
- **Website:** https://www.avta.com
- **API:** https://www.avta.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Antelope Valley Transit Authority

`travel.ustransport_avta_news.search` · `GET /posts` · passed 3/3 live tests, ~715 ms

Latest news, announcements and notices published on the official website of Antelope Valley Transit Authority, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "travel.ustransport_avta_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Antelope Valley Transit Authority

`travel.ustransport_avta_pages.search` · `GET /pages` · passed 3/3 live tests, ~647 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Antelope Valley Transit Authority.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "travel.ustransport_avta_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Antelope Valley Transit Authority

`travel.ustransport_avta_search.search` · `GET /search` · passed 3/3 live tests, ~1439 ms

Search all news and pages on the official website of Antelope Valley Transit Authority and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"groceryand"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "travel.ustransport_avta_search.search",
  "inputs": {
    "search": "groceryand",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.avta.com.

