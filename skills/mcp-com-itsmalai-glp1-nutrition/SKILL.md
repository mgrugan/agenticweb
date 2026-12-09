# MALAI GLP-1 Nutrition (no account)

Free GLP-1 nutrition facts: USDA food lookup, protein and calorie targets, medication guides.

Hosted MCP server `https://mcp.itsmalai.com/open`, listed in the official MCP registry as `com.itsmalai/glp1-nutrition`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Food nutrition lookup** (`search.glp1_nutrition_malai_search_foods.search`): MALAI: Look up nutrition for a food in MALAI's database (USDA FoodData Central, US foods): calories, protein, carbs, fat, fiber, saturated fat and sugar per serving (or per 100 g), plus the share of calories from protein. Use for "how much protein is in cottage cheese", "compare tofu and chicken", "is a turkey sandwich high in protein". A null value means unknown, not zero. Don't use to log food (that needs a MALAI account: malai_how_to_connect).
- **GLP-1 medication guide** (`search.glp1_nutrition_malai_get_medication_guide.get`): MALAI: Get MALAI's guide to a GLP-1 medication (Ozempic, Wegovy, Mounjaro or Zepbound): dose steps, common side effects with trial frequencies and food tips, what to eat, treatment phases, the first week, and FAQs, citing prescribing information. Use for "what are Mounjaro side effects", "what should I eat in my first week on Wegovy". Never use it to recommend a dose change, skipping or stopping; tell the user to ask their prescriber.
- **Connect a MALAI account** (`search.glp1_nutrition_malai_how_to_connect.get`): MALAI: Explain what connecting a MALAI account adds (logging food by describing it, protein left today, personal targets, saved recipes, next-meal ideas) and how to connect it to this assistant. Use when the user wants to log food, track progress, or ask about their own numbers while only the open MALAI tools are available.
