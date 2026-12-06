# National Pancreatic Cancer Foundation

The official website of National Pancreatic Cancer Foundation: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.npcf.us
- **API:** https://www.npcf.us/wp-json/wp/v2
- **robots.txt:** 6 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from National Pancreatic Cancer Foundation

`social.usnonprofit_npcf_news.search` · `GET /posts` · passed 3/3 live tests, ~3603 ms

Latest news, announcements and notices published on the official website of National Pancreatic Cancer Foundation, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_npcf_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of National Pancreatic Cancer Foundation

`social.usnonprofit_npcf_pages.search` · `GET /pages` · passed 3/3 live tests, ~3181 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of National Pancreatic Cancer Foundation.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_npcf_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of National Pancreatic Cancer Found…

`social.usnonprofit_npcf_search.search` · `GET /search` · passed 3/3 live tests, ~2921 ms

Search all news and pages on the official website of National Pancreatic Cancer Foundation and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"pancreatic"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_npcf_search.search",
  "inputs": {
    "search": "pancreatic",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.npcf.us.
Publishes llms.txt.

