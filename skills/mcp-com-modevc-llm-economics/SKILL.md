# Mode VC LLM Token Economics & Model Release Velocity

Query empirical frontier LLM release velocity, inference token deflation, and enterprise AI spend.

Hosted MCP server `https://modevc.com/api/mcp/llm-economics`, listed in the official MCP registry as `com.modevc/llm-economics`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Latest Charts from the Mode VC Chart of the Day** (`tools.llm_economics_get_venture_chart_of_the_day.get`): Returns the most recent charts from Mode VC's Chart of the Day archive (one new chart per day, mostly AI model, adoption, developer-package and pricing data), newest first, each with its claim, takeaway, URL and cited sources.
- **Search the Chart of the Day Archive** (`tools.llm_economics_search_charts.search`): Searches every chart in the Mode VC Chart of the Day archive by keyword over title, claim, takeaway and keywords. Returns claims, takeaways, canonical URLs, markdown endpoints and cited sources. The archive grows by one chart a day; the response states its current size.
- **LLM Inference Cost and Gross Margin Calculator** (`tools.llm_economics_calc_llm_inference_cost.get`): Estimates monthly LLM spend, cost per user and per request, prompt-cache savings, savings from routing a share of requests to a cheaper model, and gross margin against a target, for an AI product on any current Claude, GPT, Gemini, DeepSeek or Grok model at list price. Compares 9 common models. Same math and the same dated price file as https://modevc.com/tools/llm-inference-calculator.
