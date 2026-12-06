# Vaughn College of Aeronautics and Technology

The official website of Vaughn College of Aeronautics and Technology: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.vaughn.edu
- **API:** https://www.vaughn.edu/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Vaughn College of Aeronautics and Technology

`social.usnonprofit_vaughn_news.search` · `GET /posts` · passed 3/3 live tests, ~2021 ms

Latest news, announcements and notices published on the official website of Vaughn College of Aeronautics and Technology, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_vaughn_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Vaughn College of Aeronautics and Techn…

`social.usnonprofit_vaughn_pages.search` · `GET /pages` · passed 3/3 live tests, ~1166 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Vaughn College of Aeronautics and Technology.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_vaughn_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Vaughn College of Aeronautics an…

`social.usnonprofit_vaughn_search.search` · `GET /search` · passed 3/3 live tests, ~1125 ms

Search all news and pages on the official website of Vaughn College of Aeronautics and Technology and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"scholarships"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_vaughn_search.search",
  "inputs": {
    "search": "scholarships",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.vaughn.edu.
Publishes llms.txt.

