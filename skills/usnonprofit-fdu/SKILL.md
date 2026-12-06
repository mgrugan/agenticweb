# Fairleigh Dickinson University

The official website of Fairleigh Dickinson University: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.fdu.edu
- **API:** https://www.fdu.edu/wp-json/wp/v2
- **robots.txt:** 6 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Fairleigh Dickinson University

`social.usnonprofit_fdu_news.search` · `GET /posts` · passed 3/3 live tests, ~754 ms

Latest news, announcements and notices published on the official website of Fairleigh Dickinson University, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_fdu_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Fairleigh Dickinson University

`social.usnonprofit_fdu_pages.search` · `GET /pages` · passed 3/3 live tests, ~759 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Fairleigh Dickinson University.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_fdu_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://www.fdu.edu.
Publishes llms.txt.

## Not used

- `/search`: failed live test: empty list

