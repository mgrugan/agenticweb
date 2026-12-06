# Boa Editions

The official website of Boa Editions: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://boaeditions.org
- **API:** https://boaeditions.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Boa Editions

`social.usnonprofit_boaediti_news.search` · `GET /posts` · passed 3/3 live tests, ~1256 ms

Latest news, announcements and notices published on the official website of Boa Editions, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_boaediti_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Boa Editions

`social.usnonprofit_boaediti_pages.search` · `GET /pages` · passed 3/3 live tests, ~1190 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Boa Editions.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_boaediti_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Boa Editions

`social.usnonprofit_boaediti_search.search` · `GET /search` · passed 3/3 live tests, ~1673 ms

Search all news and pages on the official website of Boa Editions and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"editions"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_boaediti_search.search",
  "inputs": {
    "search": "editions",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://boaeditions.org.

