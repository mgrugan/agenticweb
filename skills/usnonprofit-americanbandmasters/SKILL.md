# American Bandmasters Association

The official website of American Bandmasters Association: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.americanbandmasters.org
- **API:** https://www.americanbandmasters.org/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from American Bandmasters Association

`social.usnonprofit_american_news.search` · `GET /posts` · passed 3/3 live tests, ~569 ms

Latest news, announcements and notices published on the official website of American Bandmasters Association, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_american_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of American Bandmasters Association

`social.usnonprofit_american_pages.search` · `GET /pages` · passed 3/3 live tests, ~822 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of American Bandmasters Association.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_american_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of American Bandmasters Association

`social.usnonprofit_american_search.search` · `GET /search` · passed 3/3 live tests, ~778 ms

Search all news and pages on the official website of American Bandmasters Association and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"selected"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_american_search.search",
  "inputs": {
    "search": "selected",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.americanbandmasters.org.

