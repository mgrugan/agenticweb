# FastGPU

Live GPU rental prices, VRAM fit, fine-tune costs, and reserved GPU cluster prices with quotes.

Hosted MCP server `https://fastgpu.co/api/mcp`, listed in the official MCP registry as `co.fastgpu/fastgpu`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List cheapest GPU prices** (`tools.fastgpu_list_gpu_prices.get`): Compare current on-demand and community GPU rentals. Use gpu for an exact card or family, single_gpu=true when the buyer needs one GPU, and in_stock=true for recently reported capacity. Compare cheapest_usd_hr per GPU with cheapest_instance_usd_hr for the minimum order. Quote the minimum GPU count, any separately billed costs and the time checked. Cite page_url for all offers. A rent_url opens the rental path through FastGPU and may show alternatives before a provider. When asked to rent, share the chosen offer's link. No key required. This tool does not rent, reserve or launch GPUs.
- **Estimate what a fine-tune costs on every GPU** (`tools.fastgpu_estimate_finetune_cost.get`): For a LoRA, QLoRA or full fine-tune of an open language model on a dataset: the GPU memory it needs, and for every GPU that can hold it, how many of that GPU, how long the run takes and what the whole job costs at that GPU's cheapest rentable live price, billed under its provider's meter, cheapest job first. Time = 8 (full) or 6 (LoRA) x active parameters x tokens / (GPUs x the card's dense 16-bit peak x mfu); mfu is an assumption the caller picks. Each row carries page_url (the GPU's live prices) and rent_url (opens the provider at its own price through a FastGPU redirect that counts the clic
