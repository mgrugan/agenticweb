# goldenratio.app

Golden-ratio design math: spacer calculator, spacing scale, grid widths, CSS vars, Tailwind setup.

Hosted MCP server `https://mcp.goldenratio.app/mcp`, listed in the official MCP registry as `app.goldenratio/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Golden Calculator** (`tools.mcp_golden_calculator.get`): The goldenratio.app Golden Calculator. Stack spacers numbered 1-11 (each is the previous x 1.618) on a left and a right side; returns whether both sides are equal and, if not, every combination of spacers that would make the shorter side match ("Try" on the site). The site starts with left = [6, 5, 6], right = [].
- **Golden spacing scale** (`tools.mcp_golden_spacing.get`): The golden spacing scale (spacers 1-11 plus half-N and double-N) with exact values, px and CSS variable names, as used by goldenratio.app and the tailwindcss-golden-ratio plugin. With default options it also returns the rounded cheatsheet table from goldenratio.app/#/spacing.
- **Golden grid** (`tools.mcp_golden_grid.get`): The golden grid from goldenratio.app/#/grid: w-grp-1..11, w-grp-half-*, w-grp-double-* percentage widths, the starter .container/.row CSS, every example row from the site with its total width, and an optional check of your own row (does it add up to exactly 100%?).
- **Golden CSS variables** (`tools.mcp_golden_css_variables.get`): The :root block of golden-ratio CSS variables (--golden-ratio-1..11, half-*, double-*, --gr) exactly as goldenratio.app ships it. Use without Tailwind.
- **tailwindcss-golden-ratio setup** (`tools.mcp_tailwind_plugin_setup.get`): How to add the tailwindcss-golden-ratio plugin (the one goldenratio.app uses): install command, tailwind.config.js, options, and the exact theme values it generates (spacing, grp widths, scale, fontSize extras, borderWidth/lineHeight) for the given options.
