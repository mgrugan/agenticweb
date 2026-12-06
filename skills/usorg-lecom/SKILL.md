# Lake Erie College of Osteopathic Medicine

The official website of Lake Erie College of Osteopathic Medicine: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://lecom.edu
- **API:** https://lecom.edu/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Lake Erie College of Osteopathic Medicine

`business.usorg_lecom_news.search` · `GET /posts` · passed 3/3 live tests, ~2079 ms

Latest news, announcements and notices published on the official website of Lake Erie College of Osteopathic Medicine, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_lecom_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Lake Erie College of Osteopathic Medicine

`business.usorg_lecom_pages.search` · `GET /pages` · passed 3/3 live tests, ~2717 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Lake Erie College of Osteopathic Medicine.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_lecom_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Lake Erie College of Osteopathic…

`business.usorg_lecom_search.search` · `GET /search` · passed 3/3 live tests, ~2148 ms

Search all news and pages on the official website of Lake Erie College of Osteopathic Medicine and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"physician"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.usorg_lecom_search.search",
  "inputs": {
    "search": "physician",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://lecom.edu.
Publishes llms.txt.

