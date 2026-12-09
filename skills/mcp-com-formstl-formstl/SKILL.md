# FormSTL

Photo-to-cutout 3D printable Gridfinity bins, custom boxes, specs and pricing.

Hosted MCP server `https://formstl.com/mcp`, listed in the official MCP registry as `com.formstl/formstl`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List FormSTL 3D generators** (`tools.formstl_list_generators.get`): List FormSTL 3D printable part generators, live URLs, export formats (STL, 3MF, STEP, 1:1 A4 PDF, SVG/DXF), credit costs, and free browser tools.
- **Get FormSTL pricing and credit packs** (`tools.formstl_get_pricing.get`): Return FormSTL pricing across $0 live browser tools, 20 free signup credits, one-time credit packs, monthly/yearly Maker Pro and Workshop plans, and subscriber top-ups.
- **Get 3D calibration and Gridfinity specs** (`tools.formstl_get_print_specs.get`): Return FormSTL physical calibration tolerances, Gridfinity 42 mm bin geometry rules, box parameters, and verified slicer presets.
- **Calculate exact Gridfinity bin or baseplate dimensions** (`tools.formstl_calculate_gridfinity_dimensi.get`): Compute exact Gridfinity 42 mm XY outer dimensions, 7 mm Z height, usable pocket depth, clamped compartment cell sizes, 6x2 mm magnet count, and Bambu/Prusa/Ender build plate fit.
- **Calculate custom 3D printed box outer & cell dimensions** (`tools.formstl_calculate_box_dimensions.get`): Compute exact outer box dimensions, clamped internal divider cell sizes, snap/sliding lid bed footprint, and Bambu/Prusa/Ender build plate fit for FormSTL custom enclosures.
- **Plan Photo-to-Cutout tray size, Gridfinity U & clearance** (`tools.formstl_plan_cutout_tray.get`): Given a physical tool length, width, thickness, and filament material, calculate FormSTL cutout pocket expansion, minimum Gridfinity X/Y/Z units or custom box size matching generator clamps, A4 1:1 fit-check PDF eligibility, and build plate fit.
