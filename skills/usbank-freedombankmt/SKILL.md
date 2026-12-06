# Freedom Bank

The official website of Freedom Bank (Columbia Falls, MT): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.freedombankmt.com
- **API:** https://www.freedombankmt.com/wp-json/wp/v2
- **robots.txt:** 0 rules apply, crawl delay 30s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Freedom Bank

`finance.usbank_freedombankmt_news.search` · `GET /posts` · passed 3/3 live tests, ~3959 ms

Latest news, announcements and notices published on the official website of Freedom Bank (Columbia Falls, MT), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_freedombankmt_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Freedom Bank

`finance.usbank_freedombankmt_pages.search` · `GET /pages` · passed 3/3 live tests, ~2773 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Freedom Bank (Columbia Falls, MT).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_freedombankmt_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Freedom Bank

`finance.usbank_freedombankmt_search.search` · `GET /search` · passed 3/3 live tests, ~3582 ms

Search all news and pages on the official website of Freedom Bank (Columbia Falls, MT) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"responsibly"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usbank_freedombankmt_search.search",
  "inputs": {
    "search": "responsibly",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.freedombankmt.com.
Publishes llms.txt.

