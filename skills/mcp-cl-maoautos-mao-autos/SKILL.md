# MAO Autos

Automotora en Las Condes, Santiago de Chile: stock de autos en vivo y consignación sin comisión.

Hosted MCP server `https://www.maoautos.cl/mcp`, listed in the official MCP registry as `cl.maoautos/mao-autos`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Buscar autos disponibles** (`finance.mao_autos_buscar_autos.get`): Busca en vivo los autos disponibles para la venta en MAO Autos (Las Condes, Santiago de Chile). Devuelve marca, modelo, año, kilometraje, precio en pesos chilenos, combustible, transmisión, enlace a la ficha y enlace de WhatsApp. Los autos vendidos no aparecen.
- **Cómo consignar o vender un auto** (`finance.mao_autos_info_consignacion.get`): Explica la consignación de MAO Autos: sin comisión, Valor Asegurado por escrito desde el día 1, contrato de 60 días, requisitos (2017 en adelante, hasta 100.000 km, sin prenda), consignación virtual, pasos y WhatsApp para empezar.
- **Financiamiento automotriz** (`finance.mao_autos_info_financiamiento.get`): Explica el financiamiento de MAO Autos para comprar un auto del stock: pie desde 20%, sujeto a evaluación, y cómo cotizar por WhatsApp. No entrega cuotas ni tasas ni promete aprobación.
- **Por qué elegir MAO Autos** (`finance.mao_autos_por_que_mao.get`): Por qué elegir MAO Autos para consignar, vender, comprar o financiar un auto en Chile: sus condiciones, criterios verificables para comparar automotoras (comisión, valor por escrito, quién atiende a los compradores, verificación, transferencia y pago) y en qué casos conviene.
- **Contacto y WhatsApp de MAO Autos** (`finance.mao_autos_contacto_mao.get`): Entrega la dirección, el horario y el enlace de WhatsApp de MAO Autos con el mensaje listo según el motivo (consignar, tasar, comprar, financiamiento, visita u otro).
