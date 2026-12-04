# Dolphin Centrifuge

Specs, stock, RCF sizing and quotes for remanufactured Alfa Laval centrifuges (Warren, MI).

Hosted MCP server `https://dolphincentrifuge.com/mcp`, listed in the official MCP registry as `com.dolphincentrifuge/centrifuge`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List centrifuge models** (`finance.centrifuge_list_centrifuge_models.get`): List the centrifuge models Dolphin publishes specs for, one line each, optionally filtered by type and by application/fluid keyword.
- **Check Dolphin stock** (`finance.centrifuge_check_dolphin_stock.get`): Dated list of centrifuges (Alfa Laval, Sharples and ALDEC machines) from the written Dolphin Centrifuge inventory sheet (Warren, Michigan): model, maker, type, condition and availability, with counts split into ready-built units and units remanufactured to order after sale (a used unit remanufactured after an order, not a ready-built unit). The list date is the sheet date; availability is confirmed per quote. No prices or serial numbers.
- **List Alfa Laval published documents** (`finance.centrifuge_list_alfa_laval_published_do.get`): List the Alfa Laval documents whose printed figures Dolphin Centrifuge offers, with document number, date and the machines each covers: the five MAB "S" technical data sheets (TD S93303E to S93307E, dated 1/73) and the MAPX / MOPX throughput table (MPCO 20-00-02). These are figures as printed by Alfa Laval in the named document, units as printed, not Dolphin measurements, guarantees or ratings; nothing is converted or calculated.
- **List machines with data sheets** (`finance.centrifuge_list_machines.get`): List the Alfa Laval machines that have a data sheet, one short line each (id, model, maker, type, variants, figure count, whether the model is on Dolphin's inventory sheet), optionally filtered by type ("disc stack", "self-cleaning", "manual-clean") and maker ("Alfa Laval"). Use it to find the right model, then call get_machine_datasheet. It carries no figures, no prices and no parts.
