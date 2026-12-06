# Harvard Law School Forum on Corporate Governance

The official website of Harvard Law School Forum on Corporate Governance: latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://corpgov.law.harvard.edu
- **API:** https://corpgov.law.harvard.edu/wp-json/wp/v2
- **robots.txt:** 7 rules apply, crawl delay 600s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Harvard Law School Forum on Corporate Gove…

`finance.usfin_corpgov_law_ha_news.search` · `GET /posts` · passed 3/3 live tests, ~1403 ms

Latest news, announcements and notices published on the official website of Harvard Law School Forum on Corporate Governance, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usfin_corpgov_law_ha_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Harvard Law School Forum on Corporate G…

`finance.usfin_corpgov_law_ha_pages.search` · `GET /pages` · passed 3/3 live tests, ~728 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Harvard Law School Forum on Corporate Governance.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usfin_corpgov_law_ha_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://corpgov.law.harvard.edu.

## Not used

- `/search`: failed live test: empty list

