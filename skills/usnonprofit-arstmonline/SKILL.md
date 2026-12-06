# Association for the Rhetoric of Science, Technology, and Medicine

The official website of Association for the Rhetoric of Science, Technology, and Medicine: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.arstmonline.org
- **API:** https://www.arstmonline.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Association for the Rhetoric of Science, T…

`social.usnonprofit_arstmonl_news.search` · `GET /posts` · passed 3/3 live tests, ~1200 ms

Latest news, announcements and notices published on the official website of Association for the Rhetoric of Science, Technology, and Medicine, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_arstmonl_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Association for the Rhetoric of Science…

`social.usnonprofit_arstmonl_pages.search` · `GET /pages` · passed 3/3 live tests, ~822 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Association for the Rhetoric of Science, Technology, and Medicine.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_arstmonl_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Association for the Rhetoric of …

`social.usnonprofit_arstmonl_search.search` · `GET /search` · passed 3/3 live tests, ~1311 ms

Search all news and pages on the official website of Association for the Rhetoric of Science, Technology, and Medicine and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"preconference"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_arstmonl_search.search",
  "inputs": {
    "search": "preconference",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.arstmonline.org.

