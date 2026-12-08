# Moedict (Taiwan Ministry of Education Chinese dictionary)

Look up a Chinese character or word and get pronunciation in Zhuyin and Pinyin, definitions, radical and stroke count.

- **Category:** text
- **Website:** https://github.com/g0v/moedict-webkit
- **API:** https://www.moedict.tw
- **robots.txt:** 4 rules apply
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Look up a Chinese character or word

`text.tw_moedict_dictionary.get` · `GET /uni/{word}` · passed 3/3 live tests, ~144 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `word` | yes | string | `"萌"` |

Example:

```json
{
  "action": "text.tw_moedict_dictionary.get",
  "inputs": {
    "word": "萌"
  }
}
```

## Site map

Crawled 3 page(s) on https://github.com.
Forms found: 3 (0 search).
OpenSearch: https://github.com/opensearch.xml
Publishes llms.txt.

