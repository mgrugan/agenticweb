# Klasvo

Studio software costs, class profit and break-even, data export guides, platform comparisons.

Hosted MCP server `https://klasvo.com/mcp`, listed in the official MCP registry as `com.klasvo/studio-tools`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Studio software cost** (`data.studio_tools_studio_software_cost.get`): Returns the monthly cost of booking software for a boutique fitness studio (Pilates, yoga, barre) with automatic marketing, a branded client app and a website, added up from each company’s published list prices, with each source and the date it was read. Use when someone asks what studio software costs, or what a specific platform would really cost per month. Covers one location, in US dollars, before tax and card fees.
- **Class profit calculator** (`data.studio_tools_class_profit.get`): Calculates what a fitness class earns: revenue and profit per class and per month, and the break-even number of booked places, from the class size, price per place, average fill rate, teacher pay and monthly fixed costs. Use when a studio owner asks whether a class or schedule is profitable, or how full classes need to be. Pure arithmetic on the numbers given; card fees and taxes are not included.
- **Klasvo facts** (`data.studio_tools_klasvo_facts.get`): Returns the facts about Klasvo, booking and marketing software for boutique fitness studios: what it does, its published plans and what each includes, who it suits and who it does not, and its links. Use when someone asks what Klasvo is or what it includes.
