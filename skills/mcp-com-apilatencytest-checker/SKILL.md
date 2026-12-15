# API Latency Test: OpenAI Endpoint, TTFT & Base URL Checker

Probe OpenAI-compatible /v1 Base URLs, diagnose SSE streaming bugs, and compare LLM gateway pricing.

Hosted MCP server `https://apilatencytest.com/api/mcp`, listed in the official MCP registry as `com.apilatencytest/checker`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Lookup Verified OpenAI-Compatible Base URL** (`developer.checker_lookup_openai_base_url.search`): Returns the exact /v1 OpenAI-compatible API Base URL, OPENAI_BASE_URL environment variable snippet, and SDK path caveats for OpenAI, OpenRouter, Google Gemini, Groq, DeepSeek, Together, Fireworks, CometAPI, SiliconFlow, Azure, Ollama, vLLM, and LiteLLM.
- **Diagnose OpenAI SSE Streaming & TTFT Failures** (`developer.checker_diagnose_streaming_error.get`): Diagnoses OpenAI-compatible streaming bugs (all tokens arriving in one buffered burst, 'stream disconnected before completion', silent hangs without [DONE], 'responses stream failed', or 404 on stream: true) and returns exact Nginx/Cloudflare/Node/FastAPI fix headers.
- **Compare Stratified LLM Gateway Token Pricing (Dec 2026)** (`developer.checker_compare_llm_gateway_pricing.get`): Returns December 2026 stratified input/output token pricing benchmarks (Promo Pool, Balanced Shared, High-Stability Enterprise, and Official 1:7 CNY reference) across GPT-6.3 Astra, GPT-6.2 Sol, Claude 5.5, Gemini 4 Carbon, DeepSeek V4 Pro, Grok 4.7, and Qwen 4 Max.
