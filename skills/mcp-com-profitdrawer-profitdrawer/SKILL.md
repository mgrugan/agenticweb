# ProfitDrawer

Read-only small business Q&A, product prices, IRS datasets and calculators from ProfitDrawer.

Hosted MCP server `https://profitdrawer.com/mcp`, listed in the official MCP registry as `com.profitdrawer/profitdrawer`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search ProfitDrawer answers** (`shopping.profitdrawer_search_profitdrawer.search`): Searches the questions and answers published by ProfitDrawer on small business bookkeeping, taxes, pricing and money. Categories: Bookkeeping basics; Small business taxes; Start a business; Pricing and profit; Personal budgeting; Google Sheets and Excel how-tos; About ProfitDrawer files. Returns up to 10 matching answers, each with id, question, short answer, category, last-updated date and the URL of the answer page. Use get_answer with an id for the full text and source.
- **Get a ProfitDrawer answer** (`shopping.profitdrawer_get_answer.get`): Returns one answer published by ProfitDrawer by id: question, short answer, full detail, source with label, published and updated dates, answer page URL, Markdown URL, related questions, and the products and calculators the answer mentions. Ids come from search_profitdrawer.
- **List answer categories** (`shopping.profitdrawer_list_categories.get`): Lists the categories of ProfitDrawer's published answers with description, number of answers and category page URL.
- **Get ProfitDrawer company facts** (`shopping.profitdrawer_get_company_info.get`): Returns public facts about ProfitDrawer: description, website, founding year with its source, area served, currency, support channels, social profiles and other facts, each with a source. Includes the About page URL.
- **List ProfitDrawer products** (`shopping.profitdrawer_list_products.get`): Lists ProfitDrawer products (spreadsheets, printables, templates, planners and printed goods) with name, price in USD, file formats, availability, product page URL and Etsy listing URL. Optional filters: words to match, collection, maximum price and file format.
- **Query a ProfitDrawer dataset** (`shopping.profitdrawer_query_dataset.search`): Returns rows from the datasets published by ProfitDrawer: irs-small-business-tax-deadlines-2027 (IRS small business tax deadlines 2027); irs-standard-mileage-rates (IRS standard mileage rates for business use, 2020 to 2026). Each row includes its IRS source URL and the date it was checked. Optional: filter by column values. Includes the dataset page URL and license.
