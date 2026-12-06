# Erie Metropolitan Transit Authority

The official website of Erie Metropolitan Transit Authority: latest news and announcements, information pages and site-wide search.

- **Category:** travel
- **Website:** https://www.ride-the-e.com
- **API:** https://www.ride-the-e.com/wp-json/wp/v2
- **robots.txt:** 0 rules apply, crawl delay 30s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Erie Metropolitan Transit Authority

`travel.ustransport_ride_the_news.search` · `GET /posts` · passed 3/3 live tests, ~718 ms

Latest news, announcements and notices published on the official website of Erie Metropolitan Transit Authority, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "travel.ustransport_ride_the_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Erie Metropolitan Transit Authority

`travel.ustransport_ride_the_pages.search` · `GET /pages` · passed 3/3 live tests, ~411 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Erie Metropolitan Transit Authority.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "travel.ustransport_ride_the_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Erie Metropolitan Transit Authority

`travel.ustransport_ride_the_search.search` · `GET /search` · passed 3/3 live tests, ~432 ms

Search all news and pages on the official website of Erie Metropolitan Transit Authority and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"christmas"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "travel.ustransport_ride_the_search.search",
  "inputs": {
    "search": "christmas",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.ride-the-e.com.

