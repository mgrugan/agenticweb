# TheMealDB

Free recipe database: find meals by name, main ingredient or cuisine, with ingredients, step-by-step instructions and photos.

- **Category:** food
- **Website:** https://www.themealdb.com/api.php
- **API:** https://www.themealdb.com
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find a recipe by meal name

`food.themealdb_recipes_recipes.search` · `GET /api/json/v1/1/search.php` · passed 3/3 live tests, ~166 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `s` | yes | string | `"Arrabiata"` |

Example:

```json
{
  "action": "food.themealdb_recipes_recipes.search",
  "inputs": {
    "s": "Arrabiata"
  }
}
```

### List meals that use a main ingredient

`food.themealdb_recipes_recipes.get` · `GET /api/json/v1/1/filter.php` · passed 3/3 live tests, ~135 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `i` | yes | string | `"chicken_breast"` |

Example:

```json
{
  "action": "food.themealdb_recipes_recipes.get",
  "inputs": {
    "i": "chicken_breast"
  }
}
```

### Full recipe for a meal ID

`food.themealdb_recipes_recipes2.get` · `GET /api/json/v1/1/lookup.php` · passed 3/3 live tests, ~125 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `i` | yes | string | `"52772"` |

Example:

```json
{
  "action": "food.themealdb_recipes_recipes2.get",
  "inputs": {
    "i": "52772"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.themealdb.com.
Forms found: 4 (4 search).

