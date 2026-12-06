# Idea to Product Sequencer

Rule-based product method: scores an idea, finds its riskiest assumption, sequences the build.

Hosted MCP server `https://mcp.modernmustardseed.com/idea-sequencer`, listed in the official MCP registry as `com.modernmustardseed/idea-sequencer`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Explain the method** (`shopping.idea_sequencer_explain_method.get`): Return one of the method's reference tables: the four stages and their exit gates, the 10 assumptions, the evidence ladder, the 18 validation tests, the MVP cut rules, the feature tags, the 10 product types with their risk priors and build rules, the 9 buyer types, the decision rules, or the risk scoring rules. Static reference, no computation on user data.
