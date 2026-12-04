# Useless Facts

Get a random curious fact, or the fact of the day, in English or German, as a lesson starter or icebreaker.

- **Category:** education
- **Website:** https://uselessfacts.jsph.pl/
- **API:** https://uselessfacts.jsph.pl
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get a random fact

`education.useless_facts_facts.get` · `GET /api/v2/facts/random` · passed 3/3 live tests, ~124 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `language` | no | string |  |

Example:

```json
{
  "action": "education.useless_facts_facts.get",
  "inputs": {}
}
```

### Get the fact of the day

`education.useless_facts_facts2.get` · `GET /api/v2/facts/today` · passed 3/3 live tests, ~125 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `language` | no | string |  |

Example:

```json
{
  "action": "education.useless_facts_facts2.get",
  "inputs": {}
}
```

## Site map

Crawled 3 page(s) on https://uselessfacts.jsph.pl.

