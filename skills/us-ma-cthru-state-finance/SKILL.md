# Massachusetts CTHRU State Finance

The Massachusetts Comptroller's open books: state payroll by employee and department, revenue collections and budget versus actual by account.

- **Category:** government
- **Website:** https://www.macomptroller.org/cthru/
- **API:** https://cthru.data.socrata.com
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### State employee pay by last name

`government.us_ma_cthru_state_fi_payroll.get` · `GET /resource/9ttk-7vz6.json` · passed 3/3 live tests, ~916 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `name_last` | yes | string | `"Gonzalez"` |
| `year` | yes | string | `"2024"` |

Example:

```json
{
  "action": "government.us_ma_cthru_state_fi_payroll.get",
  "inputs": {
    "name_last": "Gonzalez",
    "year": "2024"
  }
}
```

### Budget and spending by account for a department

`government.us_ma_cthru_state_fi_budget.get` · `GET /resource/kv7m-35wn.json` · passed 3/3 live tests, ~166 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `department_code` | yes | string | `"SJC"` |
| `fiscal_year` | yes | string | `"2005.0"` |

Example:

```json
{
  "action": "government.us_ma_cthru_state_fi_budget.get",
  "inputs": {
    "department_code": "SJC",
    "fiscal_year": "2005.0"
  }
}
```

### Revenue collections for a department and fiscal year

`government.us_ma_cthru_state_fi_revenue.get` · `GET /resource/kcy7-ivxi.json` · passed 3/3 live tests, ~551 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `department_code` | yes | string | `"DMH"` |
| `fiscal_year` | yes | string | `"2022"` |
| `fiscal_period` | yes | string | `"4"` |

Example:

```json
{
  "action": "government.us_ma_cthru_state_fi_revenue.get",
  "inputs": {
    "department_code": "DMH",
    "fiscal_year": "2022",
    "fiscal_period": "4"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.macomptroller.org.
Forms found: 7 (7 search).

