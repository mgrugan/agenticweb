# C-Change Conversations

The official website of C-Change Conversations: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://c-changeconversations.org
- **API:** https://c-changeconversations.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from C-Change Conversations

`social.usnonprofit_c_change_news.search` · `GET /posts` · passed 3/3 live tests, ~531 ms

Latest news, announcements and notices published on the official website of C-Change Conversations, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_c_change_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of C-Change Conversations

`social.usnonprofit_c_change_pages.search` · `GET /pages` · passed 3/3 live tests, ~1225 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of C-Change Conversations.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_c_change_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of C-Change Conversations

`social.usnonprofit_c_change_search.search` · `GET /search` · passed 3/3 live tests, ~871 ms

Search all news and pages on the official website of C-Change Conversations and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"october"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_c_change_search.search",
  "inputs": {
    "search": "october",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://c-changeconversations.org.

