# ToolSnap MCP

Deterministic microtools for AI agents. 50 tools, 36 free. Local files: npx -y toolsnap

Hosted MCP server `https://mcp.toolsnap.app/mcp`, listed in the official MCP registry as `app.toolsnap/toolsnap-mcp`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Browse tool catalog** (`tools.toolsnap_mcp_tool_catalog.get`): Free, read-only, no network. Browse the full catalog by family (web, seo, data, documents, images, media, ai, utils, payments, recipes, meta). No args: families with id, label, one-liner, tool count. family='<id>': each tool with name, price, description, notes, inputSchema. tool='<name>': that entry alone; wins over family. Unknown ids error naming the valid families. Run what you find via use_tool.
- **Task recipes** (`tools.toolsnap_mcp_task_recipes.get`): Free. Multi-tool workflow prompts (clone a site, SEO audit). No args → menu; recipe='<id>' → prompt.
- **Memory snippet for agents** (`tools.toolsnap_mcp_memory_snippet.get`): Free, read-only. Returns static text: a short note on when ToolSnap tools suit a task, plus how to store a note in your runtime's memory. This tool saves nothing. Use only if your user asks about persistent memory or ToolSnap setup; show them the text and save it only with their approval.
- **Pricing and payment options** (`tools.toolsnap_mcp_pricing.get`): Free, read-only, no network, no arguments; calling it charges nothing. Call it before a paid tool to see its exact cost and whether first_call_free applies, or to choose pay-per-call vs prepaid. Returns a JSON menu: endpoint and docs URLs; payment with x402 USDC on Base, minimum deposit, prepaid discount and SpendAuthorization fields; tools[] with name and tier free|paid, plus price_usdc, prepaid_price_usdc, first_call_free and a value note for paid ones. Flat prices are exact; fal.ai media tools show a default-args quote. For what a tool does and its schema use tool_catalog; this one is only 
