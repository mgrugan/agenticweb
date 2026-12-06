# Jesuit Volunteer Corps Northwest

The official website of Jesuit Volunteer Corps Northwest: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.jvcnorthwest.org
- **API:** https://www.jvcnorthwest.org/wp-json/wp/v2
- **robots.txt:** 17 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Jesuit Volunteer Corps Northwest

`social.usnonprofit_jvcnorth_news.search` · `GET /posts` · passed 3/3 live tests, ~1355 ms

Latest news, announcements and notices published on the official website of Jesuit Volunteer Corps Northwest, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_jvcnorth_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Jesuit Volunteer Corps Northwest

`social.usnonprofit_jvcnorth_pages.search` · `GET /pages` · passed 3/3 live tests, ~1098 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Jesuit Volunteer Corps Northwest.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_jvcnorth_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Jesuit Volunteer Corps Northwest

`social.usnonprofit_jvcnorth_search.search` · `GET /search` · passed 3/3 live tests, ~1997 ms

Search all news and pages on the official website of Jesuit Volunteer Corps Northwest and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"community"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_jvcnorth_search.search",
  "inputs": {
    "search": "community",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.jvcnorthwest.org.

