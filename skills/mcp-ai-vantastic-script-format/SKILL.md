# Vantastic.ai Script Format

Write and validate Vantastic.ai course scripts: format guide, sample scripts and a checker.

Hosted MCP server `https://www.vantastic.ai/mcp`, listed in the official MCP registry as `ai.vantastic/script-format`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Script format guide** (`tools.script_format_get_script_format_guide.get`): Returns the complete guide for writing a Vantastic.ai course script as Markdown: heading levels (course, categories, subcategories, lessons), flat vs. structured courses, quizzes, assignments, workbook sections (exercise, coach protocol, ethics, key insight), workbook details, the shooting script (Drehbuch) for screen recordings, and all import error codes. Read this before writing a script.
- **Sample script** (`tools.script_format_get_sample_script.get`): Returns a complete, valid sample course script. 'with_categories' shows every element of the format (categories, subcategories, lessons, quiz, assignment, workbook sections, workbook details, shooting script). 'flat' shows a simple course without categories.
- **Shooting script guide** (`tools.script_format_get_drehbuch_guide.get`): Returns how to write the shooting script (##### Shooting script or ##### Drehbuch) of a lesson for screen recordings: lines, anchors and actions, what runs before a clip, which buttons the recording robot never clicks, and the timing rules.
