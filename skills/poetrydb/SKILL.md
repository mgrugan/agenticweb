# PoetryDB

Full text of classic poems: look up a poem by title or list every poem by a poet.

- **Category:** books
- **Website:** https://poetrydb.org
- **API:** https://poetrydb.org
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Full text of a poem by title

`books.poetrydb_poems.get` · `GET /title/{title}` · passed 3/3 live tests, ~304 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `title` | yes | string | `"Ozymandias"` |

Example:

```json
{
  "action": "books.poetrydb_poems.get",
  "inputs": {
    "title": "Ozymandias"
  }
}
```

### List the poems by a poet

`books.poetrydb_poems2.get` · `GET /author/{author}/title` · passed 3/3 live tests, ~655 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `author` | yes | string | `"Emily Dickinson"` |

Example:

```json
{
  "action": "books.poetrydb_poems2.get",
  "inputs": {
    "author": "Emily Dickinson"
  }
}
```

## Site map

Crawled 3 page(s) on https://poetrydb.org.
Publishes llms.txt.

