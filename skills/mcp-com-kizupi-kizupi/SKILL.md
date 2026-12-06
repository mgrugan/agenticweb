# Kizupi

The math tutor that asks why, for grades 1 to 6, with free printable word-problem worksheets.

Hosted MCP server `https://kizupi.com/mcp`, listed in the official MCP registry as `com.kizupi/kizupi`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Math word problem worksheet** (`tools.kizupi_make_worksheet.get`): Makes a free printable sheet of 8 math word problems for a US grade (1 to 6), optionally on one topic (see list_worksheet_topics). Each problem comes with its answer, the worked line, and a focus question a grown-up can ask instead of giving the answer. Returns a printable link. Use the same seed to get the same sheet again.
- **Worksheet topics** (`tools.kizupi_list_worksheet_topics.get`): The worksheet topics for each grade (fractions, measurement, two-step problems and more), each with its page.
- **Skills by grade** (`tools.kizupi_list_skills.get`): The math skills Kizupi teaches in a grade, grouped by strand (number, operations, fractions, early algebra, geometry and measurement, data, logic). Useful for knowing what a grade covers.
