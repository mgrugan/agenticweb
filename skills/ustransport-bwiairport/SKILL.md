# Baltimore/Washington International Thurgood Marshall Airport

The official website of Baltimore/Washington International Thurgood Marshall Airport: latest news and announcements, information pages and site-wide search.

- **Category:** travel
- **Website:** https://www.bwiairport.com
- **API:** https://www.bwiairport.com/wp-json/wp/v2
- **robots.txt:** 15 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Baltimore/Washington International Thurgoo…

`travel.ustransport_bwiairpo_news.search` · `GET /posts` · passed 3/3 live tests, ~2235 ms

Latest news, announcements and notices published on the official website of Baltimore/Washington International Thurgood Marshall Airport, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "travel.ustransport_bwiairpo_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Baltimore/Washington International Thur…

`travel.ustransport_bwiairpo_pages.search` · `GET /pages` · passed 3/3 live tests, ~2267 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Baltimore/Washington International Thurgood Marshall Airport.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "travel.ustransport_bwiairpo_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Baltimore/Washington Internation…

`travel.ustransport_bwiairpo_search.search` · `GET /search` · passed 3/3 live tests, ~2264 ms

Search all news and pages on the official website of Baltimore/Washington International Thurgood Marshall Airport and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"bermudair"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "travel.ustransport_bwiairpo_search.search",
  "inputs": {
    "search": "bermudair",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.bwiairport.com.

