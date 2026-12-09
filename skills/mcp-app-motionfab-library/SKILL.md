# Motion Fab Library

Motion-graphics video prompts and 200+ motion-design techniques with working GSAP code.

Hosted MCP server `https://motionfab.app/api/library/mcp`, listed in the official MCP registry as `app.motionfab/library`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search techniques** (`media.library_search_techniques.search`): The techniques nearest in meaning to `query` (English works best: what the effect looks like or what it is for, such as "text that rises out of a blur" or "a glitch transition between scenes"), best first, with `score` (cosine similarity, 1 is the same). Each has its id, name, kind, description, when to use it, its libraries, the runtime and template of its recipe, the second of the recipe's video it is seen best in, a link to the recipe and to that frame. No code: read it with get_technique.
- **Search recipes** (`media.library_search_recipes.search`): Motion Fab's published community recipes: short videos people made, each with the prompt that makes one like it. Without `query` the newest first; with it, recipes whose English title or prompt has those words. Each has its id, slug, title, one-sentence summary, the Motion Fab template it was made with, tags, the AI model, the original author when it rebuilds someone else's video (`credit`: name, X handle, their post), its page on motionfab.app, its video and how often it was used. The prompt and the techniques come with get_recipe.
