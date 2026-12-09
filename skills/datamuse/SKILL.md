# Datamuse Word Finder

A word-finding tool for writers: get words with a similar meaning, synonyms, rhymes, words that sound alike and spelling suggestions - great for headlines, slogans and product names.

- **Category:** text
- **Website:** https://www.datamuse.com/api/
- **API:** https://api.datamuse.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Words with a similar meaning to a word or phrase

`text.datamuse_words.list` · `GET /words` · passed 3/3 live tests, ~129 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `ml` | yes | string | `"fast"` |
| `max` | no | integer |  |

Example:

```json
{
  "action": "text.datamuse_words.list",
  "inputs": {
    "ml": "fast"
  }
}
```

### Synonyms of a word

`text.datamuse_words2.list` · `GET /words` · passed 3/3 live tests, ~85 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `rel_syn` | yes | string | `"cheap"` |
| `max` | no | integer |  |

Example:

```json
{
  "action": "text.datamuse_words2.list",
  "inputs": {
    "rel_syn": "cheap"
  }
}
```

### Words that rhyme with a word

`text.datamuse_words3.list` · `GET /words` · passed 3/3 live tests, ~103 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `rel_rhy` | yes | string | `"brand"` |
| `max` | no | integer |  |

Example:

```json
{
  "action": "text.datamuse_words3.list",
  "inputs": {
    "rel_rhy": "brand"
  }
}
```

### Words that sound like a word (useful when checking brand names)

`text.datamuse_words4.list` · `GET /words` · passed 3/3 live tests, ~88 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `sl` | yes | string | `"nike"` |
| `max` | no | integer |  |

Example:

```json
{
  "action": "text.datamuse_words4.list",
  "inputs": {
    "sl": "nike"
  }
}
```

### Complete a partly typed word

`text.datamuse_words.search` · `GET /sug` · passed 3/3 live tests, ~75 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `s` | yes | string | `"mark"` |
| `max` | no | integer |  |

Example:

```json
{
  "action": "text.datamuse_words.search",
  "inputs": {
    "s": "mark"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.datamuse.com.
Forms found: 1 (0 search).

