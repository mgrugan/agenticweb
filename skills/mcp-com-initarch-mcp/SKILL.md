# InitArch

Free pre-build software architecture advisor and ARCHITECTURE.md Cookbook MCP for AI coding tools.

Hosted MCP server `https://initarch.com/mcp`, listed in the official MCP registry as `com.initarch/mcp`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get Pre-Build Architecture Intake Guide** (`tools.mcp_get_intake_guide.get`): Fetch InitArch's localized pre-build intake questions and preference chips before calling recommend_architecture when user requirements are still vague. Call only when you need structured option prompts; skip if the user already stated clear project scope and call recommend_architecture directly. Read-only lookup (never reads local files); returns { locale, questions, preference_chips } in the requested locale (defaults to "en"). Do not use to generate a plan (use recommend_architecture) or compare specific stack options (use compare_stack_options).
