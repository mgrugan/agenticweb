# U.S. Right to Know

The official website of U.S. Right to Know: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.usrtk.org
- **API:** https://www.usrtk.org/wp-json/wp/v2
- **robots.txt:** 4 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from U.S. Right to Know

`social.usnonprofit_usrtk_news.search` · `GET /posts` · passed 3/3 live tests, ~988 ms

Latest news, announcements and notices published on the official website of U.S. Right to Know, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_usrtk_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of U.S. Right to Know

`social.usnonprofit_usrtk_pages.search` · `GET /pages` · passed 3/3 live tests, ~1085 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of U.S. Right to Know.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_usrtk_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of U.S. Right to Know

`social.usnonprofit_usrtk_search.search` · `GET /search` · passed 3/3 live tests, ~1118 ms

Search all news and pages on the official website of U.S. Right to Know and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"documents"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_usrtk_search.search",
  "inputs": {
    "search": "documents",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.usrtk.org.
Publishes llms.txt.

