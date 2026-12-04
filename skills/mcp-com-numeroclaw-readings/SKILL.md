# NumeroClaw

Order a personalized numerology reading, paid by the person and delivered by email.

Hosted MCP server `https://api.numeroclaw.com/mcp/connect`, listed in the official MCP registry as `com.numeroclaw/readings`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List NumeroClaw readings** (`tools.readings_list_products.get`): Lists the numerology readings available from NumeroClaw: Theme, Name Analysis and Birthday Portrait. Use it when someone asks which readings are available, what they cost, or what details a reading needs. Takes no input. Returns, for each reading, its product id (theme, name_analysis or birthday_portrait), name, description, price in US dollars and any running sale, delivery time, refund terms, links to read about it and to a complete sample where one exists, whether it can be ordered now, and the details it requires.
