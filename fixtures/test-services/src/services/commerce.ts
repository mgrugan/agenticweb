import type { FastifyInstance } from "fastify";
import { applyFaults, authorize, errorResponse, errorSchema, mulberry32, pick, providerError, security, type ServiceContext } from "../util.js";

const CARRIERS = ["UPS", "FedEx", "DHL", "USPS"] as const;
const STATUSES = ["processing", "shipped", "in_transit", "delivered"] as const;
const PRODUCTS = ["Noise-cancelling headphones", "Mechanical keyboard", "USB-C hub", "4K monitor", "Ergonomic chair", "Standing desk", "Webcam", "Laptop stand"];

export interface CommerceState {
  version: 1 | 2;
  orders: Map<string, { orderId: string; customerId: string; status: string; total: number; currency: string; items: Array<{ sku: string; name: string; quantity: number; price: number }>; placedAt: string; cancellationId?: string }>;
  shipments: Map<string, { orderId: string; carrier: string; trackingNumber: string; status: string; estimatedDelivery: string; events: Array<{ at: string; location: string; description: string }> }>;
  returns: Map<string, { returnId: string; orderId: string; reason: string; status: string; createdAt: string }>;
  returnCounter: number;
}

export function createCommerceState(): CommerceState {
  const rnd = mulberry32(42);
  const orders: CommerceState["orders"] = new Map();
  const shipments: CommerceState["shipments"] = new Map();
  for (let i = 1; i <= 24; i++) {
    const orderId = `ORD-${String(100 + i).padStart(3, "0")}`;
    const status = pick(rnd, STATUSES);
    const items = Array.from({ length: 1 + Math.floor(rnd() * 3) }, (_, k) => {
      const name = pick(rnd, PRODUCTS);
      return { sku: `SKU-${1000 + Math.floor(rnd() * 9000)}`, name, quantity: 1 + (k % 2), price: Math.round((20 + rnd() * 380) * 100) / 100 };
    });
    const placed = new Date(Date.UTC(2026, 10, 1 + (i % 28), 9 + (i % 8)));
    orders.set(orderId, {
      orderId,
      customerId: `CUS-${1 + (i % 6)}`,
      status,
      total: Math.round(items.reduce((s, it) => s + it.price * it.quantity, 0) * 100) / 100,
      currency: "USD",
      items,
      placedAt: placed.toISOString(),
    });
    if (status !== "processing") {
      shipments.set(orderId, {
        orderId,
        carrier: pick(rnd, CARRIERS),
        trackingNumber: `TRK${Math.floor(rnd() * 1e10).toString().padStart(10, "0")}`,
        status,
        estimatedDelivery: new Date(placed.getTime() + 5 * 864e5).toISOString().slice(0, 10),
        events: [
          { at: new Date(placed.getTime() + 864e5).toISOString(), location: "Fulfilment centre", description: "Package shipped" },
          ...(status !== "shipped" ? [{ at: new Date(placed.getTime() + 2 * 864e5).toISOString(), location: "Regional hub", description: "In transit" }] : []),
          ...(status === "delivered" ? [{ at: new Date(placed.getTime() + 4 * 864e5).toISOString(), location: "Destination", description: "Delivered" }] : []),
        ],
      });
    }
  }
  // Guarantee the canonical demo order exists and is trackable.
  orders.set("ORD-123", { orderId: "ORD-123", customerId: "CUS-1", status: "in_transit", total: 249.99, currency: "USD", items: [{ sku: "SKU-4242", name: "Noise-cancelling headphones", quantity: 1, price: 249.99 }], placedAt: "2026-11-20T10:00:00.000Z" });
  shipments.set("ORD-123", { orderId: "ORD-123", carrier: "UPS", trackingNumber: "TRK0000000123", status: "in_transit", estimatedDelivery: "2026-11-26", events: [{ at: "2026-11-21T08:00:00.000Z", location: "Fulfilment centre", description: "Package shipped" }, { at: "2026-11-22T13:00:00.000Z", location: "Regional hub", description: "In transit" }] });
  return { version: 1, orders, shipments, returns: new Map(), returnCounter: 0 };
}

const orderSchema = {
  type: "object",
  required: ["orderId", "status", "total", "currency", "items"],
  properties: {
    orderId: { type: "string" },
    customerId: { type: "string" },
    status: { type: "string", enum: ["processing", "shipped", "in_transit", "delivered", "cancelled"] },
    total: { type: "number" },
    currency: { type: "string" },
    placedAt: { type: "string" },
    items: { type: "array", items: { type: "object", required: ["sku", "name", "quantity", "price"], properties: { sku: { type: "string" }, name: { type: "string" }, quantity: { type: "integer" }, price: { type: "number" } } } },
  },
};

const orderIdParam = { name: "orderId", in: "path", required: true, schema: { type: "string", pattern: "^ORD-[0-9]{3}$" }, example: "ORD-123" };

export function commerceSpec(ctx: ServiceContext, state: CommerceState) {
  const trackingV1 = {
    "/orders/{orderId}/tracking": {
      get: {
        operationId: "trackOrder",
        summary: "Track an order shipment",
        description: "Returns carrier, tracking number, shipment status and tracking events for an order.",
        tags: ["orders"],
        "x-action-key": "commerce.orders.track",
        parameters: [orderIdParam],
        responses: {
          "200": { description: "Tracking", content: { "application/json": { schema: { $ref: "#/components/schemas/Tracking" } } } },
          "404": errorResponse,
        },
      },
    },
  };
  const trackingV2 = {
    "/v2/shipments/{orderId}": {
      get: {
        operationId: "getShipment",
        summary: "Track an order shipment (v2)",
        description: "Returns the shipment for an order. Replaces /orders/{orderId}/tracking. The shipment status field is now called `state`.",
        tags: ["shipments"],
        "x-action-key": "commerce.orders.track",
        parameters: [orderIdParam],
        responses: {
          "200": { description: "Shipment", content: { "application/json": { schema: { $ref: "#/components/schemas/TrackingV2" } } } },
          "404": errorResponse,
        },
      },
    },
  };
  return {
    openapi: "3.0.3",
    info: { title: "Demo Commerce API", version: state.version === 1 ? "1.4.0" : "2.0.0", description: "Deterministic sandbox e-commerce service for the Internet Action Engine. No real orders are affected." },
    servers: [{ url: `${ctx.baseUrl}/commerce` }],
    ...security,
    paths: {
      "/orders": {
        get: {
          operationId: "listOrders",
          summary: "List orders",
          description: "List orders, optionally filtered by status.",
          tags: ["orders"],
          "x-action-key": "commerce.orders.list",
          parameters: [{ name: "status", in: "query", required: false, schema: { type: "string", enum: ["processing", "shipped", "in_transit", "delivered", "cancelled"] } }],
          responses: { "200": { description: "Orders", content: { "application/json": { schema: { type: "object", required: ["orders"], properties: { orders: { type: "array", items: orderSchema } } } } } } },
        },
      },
      "/orders/{orderId}": {
        get: {
          operationId: "getOrder",
          summary: "Get an order",
          description: "Fetch a single order with line items.",
          tags: ["orders"],
          "x-action-key": "commerce.orders.get",
          parameters: [orderIdParam],
          responses: { "200": { description: "Order", content: { "application/json": { schema: orderSchema } } }, "404": errorResponse },
        },
      },
      ...(state.version === 1 ? trackingV1 : trackingV2),
      "/orders/{orderId}/cancel": {
        post: {
          operationId: "cancelOrder",
          summary: "Cancel an order",
          description: "Cancels an order that has not shipped. Irreversible.",
          tags: ["orders"],
          "x-action-key": "commerce.orders.cancel",
          "x-side-effect": "write_irreversible",
          "x-confirmation-field": "cancellationId",
          "x-verify-with": { operationId: "getOrder", arguments: { orderId: "$input.orderId" }, condition: "followUp.body.status == 'cancelled'" },
          parameters: [orderIdParam],
          responses: { "200": { description: "Cancelled", content: { "application/json": { schema: { type: "object", required: ["orderId", "cancellationId", "status"], properties: { orderId: { type: "string" }, cancellationId: { type: "string" }, status: { type: "string" } } } } } }, "404": errorResponse, "409": errorResponse },
        },
      },
      "/returns": {
        post: {
          operationId: "initiateReturn",
          summary: "Initiate a return",
          description: "Starts a return request for a delivered order. Can be withdrawn (reversible).",
          tags: ["returns"],
          "x-action-key": "commerce.returns.initiate",
          "x-side-effect": "write_reversible",
          "x-confirmation-field": "returnId",
          "x-verify-with": { operationId: "getReturn", arguments: { returnId: "$response.body.returnId" }, condition: "followUp.body.status == 'requested'" },
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: { type: "object", required: ["orderId", "reason"], properties: { orderId: { type: "string", pattern: "^ORD-[0-9]{3}$" }, reason: { type: "string", enum: ["damaged", "wrong_item", "no_longer_needed", "other"] } } },
                example: { orderId: "ORD-123", reason: "no_longer_needed" },
              },
            },
          },
          responses: { "201": { description: "Return created", content: { "application/json": { schema: { $ref: "#/components/schemas/Return" } } } }, "404": errorResponse, "409": errorResponse },
        },
      },
      "/returns/{returnId}": {
        get: {
          operationId: "getReturn",
          summary: "Get a return",
          tags: ["returns"],
          "x-action-key": "commerce.returns.get",
          parameters: [{ name: "returnId", in: "path", required: true, schema: { type: "string" }, example: "RET-0001" }],
          responses: { "200": { description: "Return", content: { "application/json": { schema: { $ref: "#/components/schemas/Return" } } } }, "404": errorResponse },
        },
      },
      "/products/search": {
        get: {
          operationId: "searchProducts",
          summary: "Search products",
          tags: ["products"],
          "x-action-key": "commerce.products.search",
          parameters: [{ name: "q", in: "query", required: true, schema: { type: "string" }, example: "keyboard" }],
          responses: { "200": { description: "Products", content: { "application/json": { schema: { type: "object", required: ["results"], properties: { results: { type: "array", items: { type: "object", required: ["name"], properties: { name: { type: "string" }, price: { type: "number" } } } } } } } } } },
        },
      },
    },
    components: {
      ...security.components,
      schemas: {
        Error: errorSchema,
        Tracking: {
          type: "object",
          required: ["orderId", "carrier", "trackingNumber", "status", "events"],
          properties: {
            orderId: { type: "string" },
            carrier: { type: "string" },
            trackingNumber: { type: "string" },
            status: { type: "string", enum: ["shipped", "in_transit", "delivered"] },
            estimatedDelivery: { type: "string" },
            events: { type: "array", items: { type: "object", required: ["at", "description"], properties: { at: { type: "string" }, location: { type: "string" }, description: { type: "string" } } } },
          },
        },
        TrackingV2: {
          type: "object",
          required: ["orderId", "carrier", "trackingNumber", "state", "events"],
          properties: {
            orderId: { type: "string" },
            carrier: { type: "string" },
            trackingNumber: { type: "string" },
            state: { type: "string", enum: ["shipped", "in_transit", "delivered"] },
            estimatedDelivery: { type: "string" },
            events: { type: "array", items: { type: "object", required: ["at", "description"], properties: { at: { type: "string" }, location: { type: "string" }, description: { type: "string" } } } },
          },
        },
        Return: { type: "object", required: ["returnId", "orderId", "status"], properties: { returnId: { type: "string" }, orderId: { type: "string" }, reason: { type: "string" }, status: { type: "string", enum: ["requested", "withdrawn"] }, createdAt: { type: "string" } } },
      },
    },
  };
}

export function registerCommerce(app: FastifyInstance, ctx: ServiceContext, getState: () => CommerceState) {
  app.register(
    async (r) => {
      r.get("/openapi.json", async () => commerceSpec(ctx, getState()));
      r.addHook("preHandler", async (req, reply) => {
        if (req.url.endsWith("/openapi.json")) return;
        if (!authorize(ctx, req, reply)) return reply;
        if (await applyFaults(ctx, "commerce", reply)) return reply;
      });
      r.get<{ Querystring: { status?: string } }>("/orders", async (req) => {
        const orders = [...getState().orders.values()].filter((o) => !req.query.status || o.status === req.query.status);
        return { orders: orders.map(({ cancellationId: _c, ...o }) => o) };
      });
      r.get<{ Params: { orderId: string } }>("/orders/:orderId", async (req, reply) => {
        const o = getState().orders.get(req.params.orderId);
        if (!o) return providerError(reply, 404, "ORDER_NOT_FOUND", `order ${req.params.orderId} not found`);
        const { cancellationId: _c, ...rest } = o;
        return rest;
      });
      const tracking = (orderId: string) => getState().shipments.get(orderId);
      r.get<{ Params: { orderId: string } }>("/orders/:orderId/tracking", async (req, reply) => {
        if (getState().version !== 1) return reply.callNotFound();
        if (!getState().orders.has(req.params.orderId)) return providerError(reply, 404, "ORDER_NOT_FOUND", "order not found");
        const s = tracking(req.params.orderId);
        if (!s) return providerError(reply, 404, "NOT_SHIPPED", "order has not shipped yet");
        return s;
      });
      r.get<{ Params: { orderId: string } }>("/v2/shipments/:orderId", async (req, reply) => {
        if (getState().version !== 2) return reply.callNotFound();
        if (!getState().orders.has(req.params.orderId)) return providerError(reply, 404, "ORDER_NOT_FOUND", "order not found");
        const s = tracking(req.params.orderId);
        if (!s) return providerError(reply, 404, "NOT_SHIPPED", "order has not shipped yet");
        const { status, ...rest } = s;
        return { ...rest, state: status };
      });
      r.post<{ Params: { orderId: string } }>("/orders/:orderId/cancel", async (req, reply) => {
        const o = getState().orders.get(req.params.orderId);
        if (!o) return providerError(reply, 404, "ORDER_NOT_FOUND", "order not found");
        if (o.status !== "processing") return providerError(reply, 409, "NOT_CANCELLABLE", `order is ${o.status}`);
        o.status = "cancelled";
        o.cancellationId = `CXL-${o.orderId}`;
        return { orderId: o.orderId, cancellationId: o.cancellationId, status: o.status };
      });
      r.post<{ Body: { orderId?: string; reason?: string } }>("/returns", async (req, reply) => {
        const st = getState();
        const { orderId, reason } = req.body ?? {};
        if (!orderId || !reason) return providerError(reply, 400, "INVALID_REQUEST", "orderId and reason are required");
        if (!st.orders.has(orderId)) return providerError(reply, 404, "ORDER_NOT_FOUND", "order not found");
        const idem = req.headers["idempotency-key"];
        if (typeof idem === "string") {
          const prior = [...st.returns.values()].find((x) => (x as { idem?: string }).idem === idem);
          if (prior) return reply.code(201).send(prior);
        }
        st.returnCounter++;
        const ret = { returnId: `RET-${String(st.returnCounter).padStart(4, "0")}`, orderId, reason, status: "requested", createdAt: new Date(Date.UTC(2026, 11, 1, 12, st.returnCounter)).toISOString() };
        st.returns.set(ret.returnId, Object.assign({ ...ret }, typeof idem === "string" ? { idem } : {}));
        return reply.code(201).send(ret);
      });
      r.get<{ Params: { returnId: string } }>("/returns/:returnId", async (req, reply) => {
        const ret = getState().returns.get(req.params.returnId);
        if (!ret) return providerError(reply, 404, "RETURN_NOT_FOUND", "return not found");
        const { idem: _i, ...rest } = ret as typeof ret & { idem?: string };
        return rest;
      });
      r.get<{ Querystring: { q?: string } }>("/products/search", async (req) => {
        const q = (req.query.q ?? "").toLowerCase();
        return { results: PRODUCTS.filter((p) => p.toLowerCase().includes(q)).map((name, i) => ({ name, price: 49 + i * 30 })) };
      });
    },
    { prefix: "/commerce" },
  );
}
