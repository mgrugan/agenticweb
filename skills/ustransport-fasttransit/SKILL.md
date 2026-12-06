# Fairfield and Suisun Transit

The official website of Fairfield and Suisun Transit: latest news and announcements, information pages and site-wide search.

- **Category:** travel
- **Website:** https://fasttransit.org
- **API:** https://fasttransit.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Fairfield and Suisun Transit

`travel.ustransport_fasttran_news.search` · `GET /posts` · passed 3/3 live tests, ~764 ms

Latest news, announcements and notices published on the official website of Fairfield and Suisun Transit, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "travel.ustransport_fasttran_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Fairfield and Suisun Transit

`travel.ustransport_fasttran_pages.search` · `GET /pages` · passed 3/3 live tests, ~782 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Fairfield and Suisun Transit.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "travel.ustransport_fasttran_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Fairfield and Suisun Transit

`travel.ustransport_fasttran_search.search` · `GET /search` · passed 3/3 live tests, ~1477 ms

Search all news and pages on the official website of Fairfield and Suisun Transit and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"holiday"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "travel.ustransport_fasttran_search.search",
  "inputs": {
    "search": "holiday",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://fasttransit.org.

