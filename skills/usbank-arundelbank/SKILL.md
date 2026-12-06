# Arundel Bank

The official website of Arundel Bank (Glen Burnie, MD): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.arundelbank.com
- **API:** https://www.arundelbank.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Arundel Bank

`finance.usbank_arundelbank_news.search` · `GET /posts` · passed 3/3 live tests, ~3404 ms

Latest news, announcements and notices published on the official website of Arundel Bank (Glen Burnie, MD), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_arundelbank_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Arundel Bank

`finance.usbank_arundelbank_pages.search` · `GET /pages` · passed 3/3 live tests, ~3180 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Arundel Bank (Glen Burnie, MD).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usbank_arundelbank_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Arundel Bank

`finance.usbank_arundelbank_search.search` · `GET /search` · passed 3/3 live tests, ~3908 ms

Search all news and pages on the official website of Arundel Bank (Glen Burnie, MD) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"arundel"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usbank_arundelbank_search.search",
  "inputs": {
    "search": "arundel",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.arundelbank.com.

