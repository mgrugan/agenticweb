# Crunchbase News

The official website of Crunchbase News: latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://news.crunchbase.com
- **API:** https://news.crunchbase.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Crunchbase News

`finance.usfin_news_crunchbas_news.search` · `GET /posts` · passed 3/3 live tests, ~598 ms

Latest news, announcements and notices published on the official website of Crunchbase News, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usfin_news_crunchbas_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Crunchbase News

`finance.usfin_news_crunchbas_pages.search` · `GET /pages` · passed 3/3 live tests, ~1086 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Crunchbase News.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.usfin_news_crunchbas_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Crunchbase News

`finance.usfin_news_crunchbas_search.search` · `GET /search` · passed 3/3 live tests, ~865 ms

Search all news and pages on the official website of Crunchbase News and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"megadeals"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.usfin_news_crunchbas_search.search",
  "inputs": {
    "search": "megadeals",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://news.crunchbase.com.

