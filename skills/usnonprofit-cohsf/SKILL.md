# Coalition on Homelessness

The official website of Coalition on Homelessness: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.cohsf.org
- **API:** https://www.cohsf.org/wp-json/wp/v2
- **robots.txt:** 8 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Coalition on Homelessness

`social.usnonprofit_cohsf_news.search` · `GET /posts` · passed 3/3 live tests, ~2553 ms

Latest news, announcements and notices published on the official website of Coalition on Homelessness, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_cohsf_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Coalition on Homelessness

`social.usnonprofit_cohsf_pages.search` · `GET /pages` · passed 3/3 live tests, ~1837 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Coalition on Homelessness.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_cohsf_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Coalition on Homelessness

`social.usnonprofit_cohsf_search.search` · `GET /search` · passed 3/3 live tests, ~2019 ms

Search all news and pages on the official website of Coalition on Homelessness and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"statement"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_cohsf_search.search",
  "inputs": {
    "search": "statement",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.cohsf.org.

