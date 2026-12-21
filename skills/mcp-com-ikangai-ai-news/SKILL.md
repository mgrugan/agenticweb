# IKANGAI AI News

Hourly AI news with a reliability status and sources per story. Read-only, no sign-in.

Hosted MCP server `https://ai-news.ikangai.com/mcp`, listed in the official MCP registry as `com.ikangai/ai-news`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Latest AI news** (`media.ai_news_latest_stories.get`): The newest AI news stories, with reliability status, why each matters, and sources.
- **Search AI news** (`media.ai_news_search_stories.search`): Search AI news stories by words in the text, with optional filters. All words must match.
- **Projects built with AI, and tools built for AI** (`media.ai_news_built_with_ai.get`): Two lists. with_ai: things people built with AI coding tools such as Claude Code or Codex: games, clones of known products, apps, tools. For ideas for your own or your user's work. Each has what was built, how, with which tools, what to take from it, and the author's own sentence saying AI built it. for_ai: tools, libraries, skills and plugins for working with AI models and agents, such as a memory layer, an agent framework or a set of skills. Each has what it does, how it is used, what it works with, when to use it, and the author's own sentence on what it is for. Newest first. What a project
- **Engineering pieces: how tools, techniques and papers work** (`media.ai_news_engineering_pieces.get`): Longer pieces from IKANGAI AI Engineering for people who build with AI models: how a tool is designed and used, how a technique works, what a paper found and what it leaves out. Each is written from the primary material (README, specification, paper) and lists it. The kind `prompt` is a short note that quotes a prompt somebody posted on X, word for word, with a link to the post. Newest first, with title, summary and sources. Read one with get_engineering_piece.
