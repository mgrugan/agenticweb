# American-Turkic Republics Business Alliance

The official website of American-Turkic Republics Business Alliance: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://atbausa.org
- **API:** https://atbausa.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from American-Turkic Republics Business Alliance

`social.usnonprofit_atbausa_news.search` · `GET /posts` · passed 3/3 live tests, ~1670 ms

Latest news, announcements and notices published on the official website of American-Turkic Republics Business Alliance, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_atbausa_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of American-Turkic Republics Business Alli…

`social.usnonprofit_atbausa_pages.search` · `GET /pages` · passed 3/3 live tests, ~1605 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of American-Turkic Republics Business Alliance.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_atbausa_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of American-Turkic Republics Busine…

`social.usnonprofit_atbausa_search.search` · `GET /search` · passed 3/3 live tests, ~1095 ms

Search all news and pages on the official website of American-Turkic Republics Business Alliance and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"azerbaijan"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_atbausa_search.search",
  "inputs": {
    "search": "azerbaijan",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://atbausa.org.
Publishes llms.txt.

