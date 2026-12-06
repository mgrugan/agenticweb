# International Association of Baggage System Companies

The official website of International Association of Baggage System Companies: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://iabsc.org
- **API:** https://iabsc.org/wp-json/wp/v2
- **robots.txt:** 3 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from International Association of Baggage Syste…

`social.usnonprofit_iabsc_news.search` · `GET /posts` · passed 3/3 live tests, ~3331 ms

Latest news, announcements and notices published on the official website of International Association of Baggage System Companies, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_iabsc_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of International Association of Baggage Sy…

`social.usnonprofit_iabsc_pages.search` · `GET /pages` · passed 3/3 live tests, ~3898 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of International Association of Baggage System Companies.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_iabsc_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of International Association of Bag…

`social.usnonprofit_iabsc_search.search` · `GET /search` · passed 3/3 live tests, ~3904 ms

Search all news and pages on the official website of International Association of Baggage System Companies and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"building"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_iabsc_search.search",
  "inputs": {
    "search": "building",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://iabsc.org.
Publishes llms.txt.

