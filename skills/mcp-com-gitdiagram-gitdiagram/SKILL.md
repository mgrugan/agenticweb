# GitDiagram

Architecture diagrams, explanations and Mermaid source for public GitHub repositories.

Hosted MCP server `https://gitdiagram.com/mcp`, listed in the official MCP registry as `com.gitdiagram/gitdiagram`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search GitDiagram's architecture diagrams** (`developer.gitdiagram_find_repository_diagrams.search`): Search GitDiagram's library of ready-made architecture diagrams of public GitHub repositories by owner or repository name. Matches any part of "owner/repo" (e.g. "langchain", "vercel/", "react-native") and returns up to 10 repositories, most-starred first, each with its interactive diagram link. Use it to find a project's exact owner/repo from its name, or to list which repositories of an owner or topic already have diagrams. It searches repository names only, not code or file contents.
