# Foundation for the Advancement in Research in Medicine

The official website of Foundation for the Advancement in Research in Medicine: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.farmortho.org
- **API:** https://www.farmortho.org/wp-json/wp/v2
- **robots.txt:** 7 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Foundation for the Advancement in Research…

`social.usnonprofit_farmorth_news.search` · `GET /posts` · passed 3/3 live tests, ~1148 ms

Latest news, announcements and notices published on the official website of Foundation for the Advancement in Research in Medicine, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_farmorth_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Foundation for the Advancement in Resea…

`social.usnonprofit_farmorth_pages.search` · `GET /pages` · passed 3/3 live tests, ~1149 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Foundation for the Advancement in Research in Medicine.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_farmorth_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Foundation for the Advancement i…

`social.usnonprofit_farmorth_search.search` · `GET /search` · passed 3/3 live tests, ~1037 ms

Search all news and pages on the official website of Foundation for the Advancement in Research in Medicine and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"replacement"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_farmorth_search.search",
  "inputs": {
    "search": "replacement",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.farmortho.org.

