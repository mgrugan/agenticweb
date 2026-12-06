# Northwest Osteopathic Medical Foundation

The official website of Northwest Osteopathic Medical Foundation: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.nwosteo.org
- **API:** https://www.nwosteo.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Northwest Osteopathic Medical Foundation

`social.usnonprofit_nwosteo_news.search` · `GET /posts` · passed 3/3 live tests, ~974 ms

Latest news, announcements and notices published on the official website of Northwest Osteopathic Medical Foundation, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_nwosteo_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Northwest Osteopathic Medical Foundation

`social.usnonprofit_nwosteo_pages.search` · `GET /pages` · passed 3/3 live tests, ~760 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Northwest Osteopathic Medical Foundation.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_nwosteo_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Northwest Osteopathic Medical Fo…

`social.usnonprofit_nwosteo_search.search` · `GET /search` · passed 3/3 live tests, ~634 ms

Search all news and pages on the official website of Northwest Osteopathic Medical Foundation and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"beneshia"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_nwosteo_search.search",
  "inputs": {
    "search": "beneshia",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.nwosteo.org.
Publishes llms.txt.

