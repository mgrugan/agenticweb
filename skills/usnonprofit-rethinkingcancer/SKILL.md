# Foundation for Advancement in Cancer Therapy

The official website of Foundation for Advancement in Cancer Therapy: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://rethinkingcancer.org
- **API:** https://rethinkingcancer.org/wp-json/wp/v2
- **robots.txt:** 8 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find pages on the official website of Foundation for Advancement in Cancer Th…

`social.usnonprofit_rethinki_pages.search` · `GET /pages` · passed 3/3 live tests, ~7463 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Foundation for Advancement in Cancer Therapy.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_rethinki_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Foundation for Advancement in Ca…

`social.usnonprofit_rethinki_search.search` · `GET /search` · passed 3/3 live tests, ~3057 ms

Search all news and pages on the official website of Foundation for Advancement in Cancer Therapy and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"exciting"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_rethinki_search.search",
  "inputs": {
    "search": "exciting",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://rethinkingcancer.org.

## Not used

- `/posts`: failed live test: timeout

