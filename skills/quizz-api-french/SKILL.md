# Quizz API (French quiz questions)

Get multiple-choice quiz questions in French by subject and difficulty, for French-language classes and general knowledge games.

- **Category:** education
- **Website:** https://quizzapi.jomoreschi.fr/
- **API:** https://quizzapi.jomoreschi.fr
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get French multiple-choice quiz questions

`education.quizz_api_french_quiz.get` · `GET /api/v2/quiz` · passed 3/3 live tests, ~470 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `limit` | yes | integer | `3` |
| `category` | no | string |  |
| `difficulty` | no | string |  |

Example:

```json
{
  "action": "education.quizz_api_french_quiz.get",
  "inputs": {
    "limit": 3
  }
}
```

## Site map

Crawled 1 page(s) on https://quizzapi.jomoreschi.fr.

