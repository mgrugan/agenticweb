# Genesee Valley Indivisible

The official website of Genesee Valley Indivisible: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://geneseevalleyindivisible.org
- **API:** https://geneseevalleyindivisible.org/wp-json/wp/v2
- **robots.txt:** 9 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Genesee Valley Indivisible

`social.usnonprofit_geneseev_news.search` · `GET /posts` · passed 3/3 live tests, ~1373 ms

Latest news, announcements and notices published on the official website of Genesee Valley Indivisible, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_geneseev_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Genesee Valley Indivisible

`social.usnonprofit_geneseev_pages.search` · `GET /pages` · passed 3/3 live tests, ~1022 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Genesee Valley Indivisible.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_geneseev_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Genesee Valley Indivisible

`social.usnonprofit_geneseev_search.search` · `GET /search` · passed 3/3 live tests, ~939 ms

Search all news and pages on the official website of Genesee Valley Indivisible and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"thursdays"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_geneseev_search.search",
  "inputs": {
    "search": "thursdays",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://geneseevalleyindivisible.org.
Publishes llms.txt.

