# NASA TechPort

Get the description, status, dates, partners and benefits of a NASA technology development project.

- **Category:** science
- **Website:** https://techport.nasa.gov/help/api
- **API:** https://techport.nasa.gov
- **robots.txt:** 33 rules apply
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get one NASA technology project

`science.us_nasa_techport_technology.get` · `GET /api/projects/{projectId}` · passed 3/3 live tests, ~208 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `projectId` | yes | integer | `17792` |

Example:

```json
{
  "action": "science.us_nasa_techport_technology.get",
  "inputs": {
    "projectId": 17792
  }
}
```

## Site map

Crawled 1 page(s) on https://techport.nasa.gov.

