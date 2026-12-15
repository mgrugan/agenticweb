# Al Quran Cloud

Read verses and chapters of the Quran in Arabic or in translation, for religious education lessons.

- **Category:** text
- **Website:** https://alquran.cloud/api
- **API:** https://api.alquran.cloud
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get one verse in a chosen edition or translation

`text.alquran_cloud_quran.get` · `GET /v1/ayah/{reference}/{edition}` · passed 3/3 live tests, ~103 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `reference` | yes | string | `"2:255"` |
| `edition` | yes | string | `"en.asad"` |

Example:

```json
{
  "action": "text.alquran_cloud_quran.get",
  "inputs": {
    "reference": "2:255",
    "edition": "en.asad"
  }
}
```

### Get a whole chapter in a chosen edition or translation

`text.alquran_cloud_quran2.get` · `GET /v1/surah/{number}/{edition}` · passed 3/3 live tests, ~22 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `number` | yes | integer | `1` |
| `edition` | yes | string | `"en.asad"` |

Example:

```json
{
  "action": "text.alquran_cloud_quran2.get",
  "inputs": {
    "number": 1,
    "edition": "en.asad"
  }
}
```

## Site map

Crawled 3 page(s) on https://alquran.cloud.
Forms found: 1 (1 search).

