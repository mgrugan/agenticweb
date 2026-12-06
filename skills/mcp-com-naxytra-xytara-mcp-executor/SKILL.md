# xytara MCP Executor

Pay-per-call MCP tools and signed on-chain attestations: 20 free/day, then x402 or a spend key.

Hosted MCP server `https://mcp.naxytra.com/mcp`, listed in the official MCP registry as `com.naxytra/xytara-mcp-executor`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Summarize text (extractive)** (`tools.xytara_mcp_executor_summarize.get`): Extractive summary: returns the first sentences of the text (default 3, up to 10) capped at max_chars (default 600, 50-2000), taken from the first 4000 characters. Deterministic; it does not paraphrase. `truncated` is true when the source was longer than the considered window. Price: $0.01 USDC per call on Base mainnet ($0.001 on Base Sepolia), paid with x402; failed calls are not charged.
- **Tool catalog (free)** (`tools.xytara_mcp_executor_catalog.get`): Lists the enabled tools with titles, descriptions and the price. Same information as tools/list. Free: never requires payment.
- **Reply draft skeleton** (`tools.xytara_mcp_executor_reply_draft.get`): Builds a structured reply to a message: greeting to the sender (name detected from the sign-off, or sender_name), acknowledgement, every question and request found in the message listed with an answer placeholder, deadlines noted, and a tone-matched sign-off. Deterministic template: it organizes the reply but does not invent the answers (placeholders in [brackets]). Input up to 20000 characters. Price: $0.01 USDC per call on Base mainnet ($0.001 on Base Sepolia), paid with x402; failed calls are not charged.
- **Chunk text for RAG** (`tools.xytara_mcp_executor_text_chunk.get`): Splits text into chunks of at most max_chars (100-20000, default 2000) preferring paragraph, line, sentence and word boundaries, with optional overlap (up to half of max_chars). Sizes are UTF-16 code units; surrogate pairs (emoji) are never split. Input up to 250000 characters. Price: $0.01 USDC per call on Base mainnet ($0.001 on Base Sepolia), paid with x402; failed calls are not charged.
