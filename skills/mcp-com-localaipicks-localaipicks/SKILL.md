# Local AI Picks

Find open-weight AI models that fit your hardware, with weight sizes, memory and sources.

Hosted MCP server `https://localaipicks.com/mcp`, listed in the official MCP registry as `com.localaipicks/localaipicks`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List model tasks** (`search.localaipicks_list_tasks.get`): The tasks Local AI Picks lists open-weight models for (text LLM, coding, speech to text, text to speech, image, video, music, translation, OCR), with the number of current models and the page for each.
- **Find a GPU to rent** (`search.localaipicks_find_gpu_rentals.search`): Hourly GPU rental for a model that does not fit on the user’s own device. Give slug (from find_models) or memory_gb (the memory the model needs) to get the cheapest single GPU on each platform with room for it, sorted by price; give neither to list all platforms with every GPU, VRAM and on-demand price. Links are affiliate or referral links (Local AI Picks earns a commission or platform credit); disclose that when you share one. Prices are dated; no speed estimates.
