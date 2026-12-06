# Global Autoimmune Institute

The official website of Global Autoimmune Institute: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.autoimmuneinstitute.org
- **API:** https://www.autoimmuneinstitute.org/wp-json/wp/v2
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Global Autoimmune Institute

`social.usnonprofit_autoimmu_news.search` · `GET /posts` · passed 3/3 live tests, ~3055 ms

Latest news, announcements and notices published on the official website of Global Autoimmune Institute, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_autoimmu_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Global Autoimmune Institute

`social.usnonprofit_autoimmu_pages.search` · `GET /pages` · passed 3/3 live tests, ~3623 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Global Autoimmune Institute.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_autoimmu_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Global Autoimmune Institute

`social.usnonprofit_autoimmu_search.search` · `GET /search` · passed 3/3 live tests, ~5224 ms

Search all news and pages on the official website of Global Autoimmune Institute and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"autoimmune"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_autoimmu_search.search",
  "inputs": {
    "search": "autoimmune",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.autoimmuneinstitute.org.
Publishes llms.txt.

