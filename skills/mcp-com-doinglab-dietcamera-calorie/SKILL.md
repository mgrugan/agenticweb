# DietCamera Calorie Dictionary

Calories and nutrition for 50,000+ Korean foods, franchise menus and packaged foods.

Hosted MCP server `https://mcp.dietcamera.doinglab.com/mcp`, listed in the official MCP registry as `com.doinglab.dietcamera/calorie`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Korean food calories** (`tools.calorie_search_food.search`): Search the DietCamera calorie dictionary (50,000+ Korean dishes, Korean franchise menus and packaged foods) by name. Use it when the user asks for the calories or nutrition of a food and you need to find matching items. Returns up to 20 items, each with serving size, kcal per serving and per 100 g/ml, carbohydrate, protein, fat, sugars, sodium, an "AI 추정치, 참고용" (AI estimate) flag when values are estimated, and the URL of the source page. Names are matched in Korean, e.g. "김치찌개", "스타벅스 라떼", "불닭볶음면".
- **New franchise menu calories** (`tools.calorie_new_menus.get`): List new menu items that Korean franchise brands published official nutrition information for in a given month, sorted by calories (up to 20). Leave month empty for the latest month. Returns the brands of that month and the URL of the monthly guide page with the full list. Use brand to narrow the list.
