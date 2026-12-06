# Science Fiction and Fantasy Writers Association

The official website of Science Fiction and Fantasy Writers Association: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.sfwa.org
- **API:** https://www.sfwa.org/wp-json/wp/v2
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Science Fiction and Fantasy Writers Associ…

`social.usnonprofit_sfwa_news.search` · `GET /posts` · passed 3/3 live tests, ~2520 ms

Latest news, announcements and notices published on the official website of Science Fiction and Fantasy Writers Association, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_sfwa_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Science Fiction and Fantasy Writers Ass…

`social.usnonprofit_sfwa_pages.search` · `GET /pages` · passed 3/3 live tests, ~1730 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Science Fiction and Fantasy Writers Association.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_sfwa_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Science Fiction and Fantasy Writ…

`social.usnonprofit_sfwa_search.search` · `GET /search` · passed 3/3 live tests, ~2556 ms

Search all news and pages on the official website of Science Fiction and Fantasy Writers Association and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"writers"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_sfwa_search.search",
  "inputs": {
    "search": "writers",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.sfwa.org.

