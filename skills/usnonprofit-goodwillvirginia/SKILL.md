# Goodwill of Central and Coastal Virginia

The official website of Goodwill of Central and Coastal Virginia: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://goodwillvirginia.org
- **API:** https://goodwillvirginia.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Goodwill of Central and Coastal Virginia

`social.usnonprofit_goodwill_news.search` · `GET /posts` · passed 3/3 live tests, ~1017 ms

Latest news, announcements and notices published on the official website of Goodwill of Central and Coastal Virginia, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_goodwill_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Goodwill of Central and Coastal Virginia

`social.usnonprofit_goodwill_pages.search` · `GET /pages` · passed 3/3 live tests, ~1030 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Goodwill of Central and Coastal Virginia.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_goodwill_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Goodwill of Central and Coastal …

`social.usnonprofit_goodwill_search.search` · `GET /search` · passed 3/3 live tests, ~843 ms

Search all news and pages on the official website of Goodwill of Central and Coastal Virginia and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"celebrate"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_goodwill_search.search",
  "inputs": {
    "search": "celebrate",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://goodwillvirginia.org.

