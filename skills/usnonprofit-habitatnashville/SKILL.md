# Habitat for Humanity of Greater Nashville

The official website of Habitat for Humanity of Greater Nashville: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://habitatnashville.org
- **API:** https://habitatnashville.org/wp-json/wp/v2
- **robots.txt:** 11 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Habitat for Humanity of Greater Nashville

`social.usnonprofit_habitatn_news.search` · `GET /posts` · passed 3/3 live tests, ~1590 ms

Latest news, announcements and notices published on the official website of Habitat for Humanity of Greater Nashville, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_habitatn_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Habitat for Humanity of Greater Nashville

`social.usnonprofit_habitatn_pages.search` · `GET /pages` · passed 3/3 live tests, ~3456 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Habitat for Humanity of Greater Nashville.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_habitatn_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Habitat for Humanity of Greater …

`social.usnonprofit_habitatn_search.search` · `GET /search` · passed 3/3 live tests, ~1194 ms

Search all news and pages on the official website of Habitat for Humanity of Greater Nashville and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"excellence"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_habitatn_search.search",
  "inputs": {
    "search": "excellence",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://habitatnashville.org.

