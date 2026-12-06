# Merrimack College

The official website of Merrimack College: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.merrimack.edu
- **API:** https://www.merrimack.edu/wp-json/wp/v2
- **robots.txt:** 17 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Merrimack College

`social.usnonprofit_merrimac_news.search` · `GET /posts` · passed 3/3 live tests, ~1231 ms

Latest news, announcements and notices published on the official website of Merrimack College, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_merrimac_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Merrimack College

`social.usnonprofit_merrimac_pages.search` · `GET /pages` · passed 3/3 live tests, ~1586 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Merrimack College.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_merrimac_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Merrimack College

`social.usnonprofit_merrimac_search.search` · `GET /search` · passed 3/3 live tests, ~1902 ms

Search all news and pages on the official website of Merrimack College and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"merrimack"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_merrimac_search.search",
  "inputs": {
    "search": "merrimack",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.merrimack.edu.
Publishes llms.txt.

