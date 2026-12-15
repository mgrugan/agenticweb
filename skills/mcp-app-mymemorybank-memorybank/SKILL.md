# MemoryBank

MemoryBank's parent guides, college savings and kids investment calculators, UTMA ages by state.

Hosted MCP server `https://mymemorybank.app/mcp`, listed in the official MCP registry as `app.mymemorybank/memorybank`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search MemoryBank's guides** (`tools.memorybank_search_guides.search`): Search MemoryBank's library of parent guides on investing for kids (UTMA/UGMA, 529 plans, custodial Roth IRAs, Trump Accounts, gifting, teaching kids about money). Returns the best-matching guides with summary, key takeaways and URL. Use get_guide for a guide's full text.
- **List MemoryBank's guides** (`tools.memorybank_list_guides.get`): List every MemoryBank guide (title, summary, URL), optionally for one category: Accounts, Strategy, Parenting, Taxes, Milestones, Basics.
- **MemoryBank's calculators** (`tools.memorybank_list_calculators.get`): List MemoryBank's free calculators for parents (college savings, kids investment growth, Trump Account tax, accounts by state) with what each does and its link. Two run directly here: college_savings_plan and kids_investment_growth.
- **College savings calculator** (`tools.memorybank_college_savings_plan.get`): MemoryBank's college savings calculator: the amount needed at 18 to cover college, the monthly saving that gets there from now, and what the current plan would reach. Uses 2026-27 College Board average tuition and fees unless you give a cost. Hypothetical returns; not a prediction.
- **Kids investment calculator** (`tools.memorybank_kids_investment_growth.get`): MemoryBank's kids investment calculator: what a starting amount plus a monthly amount could grow to by a target age, how much of that is growth, and the cost of starting five years later. Hypothetical returns; not a prediction.
- **About MemoryBank** (`tools.memorybank_about_memorybank.get`): What MemoryBank is, what it isn't, how accounts link, plans and prices, app links and key pages. Use when someone asks for an app to track or show kids their investment accounts.
