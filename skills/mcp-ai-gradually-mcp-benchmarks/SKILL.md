# Gradually AI Benchmarks

Compare AI models with the Gradually Meta-Score and the GraduallyBench test results.

Hosted MCP server `https://mcp.gradually.ai/mcp`, listed in the official MCP registry as `ai.gradually.mcp/benchmarks`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List benchmarks** (`tools.benchmarks_list_benchmarks.get`): Lists the Gradually Meta-Score and the GraduallyBench tests run by gradually.ai, with what they measure, their unit, data date, limits and number of models. For questions about which benchmarks, areas and benchmark IDs exist or how a score is to be read.
- **Meta-Score leaderboard** (`tools.benchmarks_get_meta_score_leaderboard.get`): Returns language models ranked by the Gradually Meta-Score, overall or in one area such as coding, reasoning or math. For questions about which models lead.
- **GraduallyBench results** (`tools.benchmarks_get_benchmark_results.get`): Returns the results of one GraduallyBench test, best value first: "image" (image generation), "decision" (decisions between options), "stt" (speech to text) or "tts" (text to speech).
