# Resource Media

The official website of Resource Media: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.resource-media.org
- **API:** https://www.resource-media.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Resource Media

`social.usnonprofit_resource_news.search` · `GET /posts` · passed 3/3 live tests, ~1522 ms

Latest news, announcements and notices published on the official website of Resource Media, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_resource_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Resource Media

`social.usnonprofit_resource_pages.search` · `GET /pages` · passed 3/3 live tests, ~1202 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Resource Media.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_resource_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Resource Media

`social.usnonprofit_resource_search.search` · `GET /search` · passed 3/3 live tests, ~758 ms

Search all news and pages on the official website of Resource Media and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"hello"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_resource_search.search",
  "inputs": {
    "search": "hello",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.resource-media.org.

