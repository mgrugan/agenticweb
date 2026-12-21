# Hausklasse

German energy certificates (Energieausweis) for homes: which one you need, what data, order status.

Hosted MCP server `https://hausklasse.com/mcp`, listed in the official MCP registry as `com.hausklasse/hausklasse`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Check which German energy certificate (Energieausweis) a building needs** (`data.hausklasse_check_which_energy_certifica.get`): Use this when someone in Germany needs an Energieausweis for a house or apartment building (to sell, rent or replace an expiring one) and asks which kind they need or may choose: Verbrauchsausweis (consumption-based, 59 €) or Bedarfsausweis (demand-based, 119 €). Applies Hausklasse's rule check (§ 80 Abs. 3 GModG until 31 Dec 2026, free choice from 1 Jan 2027) and returns which certificates are allowed and why (German reason as on the site), price and delivery time, or the one follow-up question to answer, plus an order_link that opens the questionnaire prefilled. Do not use for offices, shops
- **Get the checklist for ordering a German energy certificate** (`data.hausklasse_get_energy_certificate_check.get`): Use this when someone ordering a German Energieausweis asks what information, bills or photos they need: returns what to have ready before starting the order for the Verbrauchsausweis (59 €) or the Bedarfsausweis (119 €): bills or construction details, heating, a photo; plus price, delivery time and an order link. Do not use to decide which certificate applies: use check_which_energy_certificate. Free.
