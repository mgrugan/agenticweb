# American Academy of Clinical Neuropsychology

The official website of American Academy of Clinical Neuropsychology: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://theaacn.org
- **API:** https://theaacn.org/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from American Academy of Clinical Neuropsychology

`social.usnonprofit_theaacn_news.search` · `GET /posts` · passed 3/3 live tests, ~1811 ms

Latest news, announcements and notices published on the official website of American Academy of Clinical Neuropsychology, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_theaacn_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of American Academy of Clinical Neuropsych…

`social.usnonprofit_theaacn_pages.search` · `GET /pages` · passed 3/3 live tests, ~1906 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of American Academy of Clinical Neuropsychology.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_theaacn_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of American Academy of Clinical Neu…

`social.usnonprofit_theaacn_search.search` · `GET /search` · passed 3/3 live tests, ~1302 ms

Search all news and pages on the official website of American Academy of Clinical Neuropsychology and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"performance"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_theaacn_search.search",
  "inputs": {
    "search": "performance",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://theaacn.org.

