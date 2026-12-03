# Random Lovecraft

Random sentences from the complete works of H.P. Lovecraft. CORS-enabled.

- **Category:** text
- **Website:** https://randomlovecraft.com
- **API:** https://randomlovecraft.com/api
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-03 by site-agent 0.1.0. No login or API key needed.

## Actions

### List all books

`text.randomlovecraft_books.list` · `GET /books` · passed 3/3 live tests, ~101 ms

Example:

```json
{
  "action": "text.randomlovecraft_books.list",
  "inputs": {}
}
```

### A random sentence

`text.randomlovecraft_sentences.list` · `GET /sentences` · passed 3/3 live tests, ~116 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `limit` | no | integer | `1` |

Example:

```json
{
  "action": "text.randomlovecraft_sentences.list",
  "inputs": {
    "limit": 1
  }
}
```

## Site map

Crawled 1 page(s) on https://randomlovecraft.com.

## Not used

- `/books/{id}/sentences`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/sentences/{id}`: needs inputs we can't fill without guessing (e.g. a record ID)

