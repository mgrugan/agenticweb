# JobTech Taxonomy (Sweden)

Sweden's public labour-market taxonomy of occupations, skills and industries, used to code job ads and CVs.

- **Category:** business
- **Website:** https://jobtechdev.se/en/components/jobtech-taxonomy
- **API:** https://taxonomy.api.jobtechdev.se
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### List concept types

`business.se_jobtech_taxonomy_skills.list` · `GET /v1/taxonomy/main/concept/types` · passed 3/3 live tests, ~131 ms

Example:

```json
{
  "action": "business.se_jobtech_taxonomy_skills.list",
  "inputs": {}
}
```

### List concepts of a type (occupations, skills, etc.)

`business.se_jobtech_taxonomy_skills2.list` · `GET /v1/taxonomy/main/concepts` · passed 3/3 live tests, ~410 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `type` | yes | string | `"occupation-name"` |
| `limit` | yes | integer | `5` |
| `offset` | no | integer |  |

Example:

```json
{
  "action": "business.se_jobtech_taxonomy_skills2.list",
  "inputs": {
    "type": "occupation-name",
    "limit": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://jobtechdev.se.

