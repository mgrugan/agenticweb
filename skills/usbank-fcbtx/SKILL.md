# First Community Bank

The official website of First Community Bank (San Benito, TX): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.fcbtx.com
- **API:** https://www.fcbtx.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from First Community Bank

`finance.usbank_fcbtx_news.search` · `GET /posts` · passed 3/3 live tests, ~2503 ms

Latest news, announcements and notices published on the official website of First Community Bank (San Benito, TX), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_fcbtx_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of First Community Bank

`finance.usbank_fcbtx_pages.search` · `GET /pages` · passed 3/3 live tests, ~1733 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of First Community Bank (San Benito, TX).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_fcbtx_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of First Community Bank

`finance.usbank_fcbtx_search.search` · `GET /search` · passed 3/3 live tests, ~1059 ms

Search all news and pages on the official website of First Community Bank (San Benito, TX) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"brewfest"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usbank_fcbtx_search.search",
  "inputs": {
    "search": "brewfest",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.fcbtx.com.

