# Random Word

Get random words of a chosen length, in English or other languages, for spelling tests, word games and vocabulary warm-ups.

- **Category:** text
- **Website:** https://random-word-api.herokuapp.com/home
- **API:** https://random-word-api.herokuapp.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get random words

`text.random_word_generato_words.get` · `GET /word` · passed 3/3 live tests, ~133 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `number` | yes | integer | `5` |
| `length` | no | integer |  |
| `lang` | no | string |  |

Example:

```json
{
  "action": "text.random_word_generato_words.get",
  "inputs": {
    "number": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://random-word-api.herokuapp.com.

