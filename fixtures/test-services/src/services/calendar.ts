import type { FastifyInstance } from "fastify";
import { applyFaults, authorize, errorResponse, errorSchema, providerError, security, type ServiceContext } from "../util.js";

export interface CalendarState {
  events: Map<string, { eventId: string; title: string; start: string; end: string; attendees: string[]; status: "confirmed" | "cancelled" }>;
  counter: number;
}

export function createCalendarState(): CalendarState {
  const events: CalendarState["events"] = new Map();
  const seed = [
    ["Quarterly planning", "2026-12-07T15:00:00Z", "2026-12-07T16:00:00Z"],
    ["Design review", "2026-12-08T17:00:00Z", "2026-12-08T17:30:00Z"],
    ["1:1 with Sam", "2026-12-09T14:00:00Z", "2026-12-09T14:30:00Z"],
    ["Infra incident retro", "2026-12-10T19:00:00Z", "2026-12-10T20:00:00Z"],
  ] as const;
  seed.forEach(([title, start, end], i) => {
    const eventId = `EVT-${String(i + 1).padStart(4, "0")}`;
    events.set(eventId, { eventId, title, start, end, attendees: ["alex@example.test"], status: "confirmed" });
  });
  return { events, counter: seed.length };
}

const eventSchema = {
  type: "object",
  required: ["eventId", "title", "start", "end", "status"],
  properties: { eventId: { type: "string" }, title: { type: "string" }, start: { type: "string" }, end: { type: "string" }, attendees: { type: "array", items: { type: "string" } }, status: { type: "string", enum: ["confirmed", "cancelled"] } },
};

export function calendarSpec(ctx: ServiceContext) {
  return {
    openapi: "3.0.3",
    info: { title: "Demo Calendar API", version: "1.0.0", description: "Deterministic sandbox calendar. Events live in memory only." },
    servers: [{ url: `${ctx.baseUrl}/calendar` }],
    ...security,
    paths: {
      "/events": {
        get: {
          operationId: "listEvents",
          summary: "List calendar events",
          tags: ["events"],
          "x-action-key": "calendar.events.list",
          parameters: [
            { name: "from", in: "query", required: false, schema: { type: "string" }, example: "2026-12-01" },
            { name: "to", in: "query", required: false, schema: { type: "string" }, example: "2026-12-31" },
          ],
          responses: { "200": { description: "Events", content: { "application/json": { schema: { type: "object", required: ["events"], properties: { events: { type: "array", items: eventSchema } } } } } } },
        },
        post: {
          operationId: "createEvent",
          summary: "Create a calendar event",
          description: "Creates an event. Reversible: the event can be deleted.",
          tags: ["events"],
          "x-action-key": "calendar.events.create",
          "x-side-effect": "write_reversible",
          "x-confirmation-field": "eventId",
          "x-verify-with": { operationId: "getEvent", arguments: { eventId: "$response.body.eventId" }, condition: "followUp.body.status == 'confirmed'" },
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: { type: "object", required: ["title", "start", "end"], properties: { title: { type: "string" }, start: { type: "string" }, end: { type: "string" }, attendees: { type: "array", items: { type: "string" } } } },
                example: { title: "Agent sync", start: "2026-12-15T16:00:00Z", end: "2026-12-15T16:30:00Z", attendees: ["alex@example.test"] },
              },
            },
          },
          responses: { "201": { description: "Created", content: { "application/json": { schema: eventSchema } } }, "400": errorResponse, "409": errorResponse },
        },
      },
      "/events/{eventId}": {
        get: {
          operationId: "getEvent",
          summary: "Get an event",
          tags: ["events"],
          "x-action-key": "calendar.events.get",
          parameters: [{ name: "eventId", in: "path", required: true, schema: { type: "string" }, example: "EVT-0001" }],
          responses: { "200": { description: "Event", content: { "application/json": { schema: eventSchema } } }, "404": errorResponse },
        },
        delete: {
          operationId: "deleteEvent",
          summary: "Delete an event",
          tags: ["events"],
          "x-action-key": "calendar.events.delete",
          parameters: [{ name: "eventId", in: "path", required: true, schema: { type: "string" } }],
          responses: { "200": { description: "Deleted", content: { "application/json": { schema: eventSchema } } }, "404": errorResponse },
        },
      },
      "/availability": {
        get: {
          operationId: "checkAvailability",
          summary: "Check free/busy availability for a day",
          tags: ["availability"],
          "x-action-key": "calendar.availability.check",
          parameters: [{ name: "date", in: "query", required: true, schema: { type: "string", pattern: "^\\d{4}-\\d{2}-\\d{2}$" }, example: "2026-12-08" }],
          responses: { "200": { description: "Availability", content: { "application/json": { schema: { type: "object", required: ["date", "busy"], properties: { date: { type: "string" }, busy: { type: "array", items: { type: "object", properties: { start: { type: "string" }, end: { type: "string" } } } } } } } } } },
        },
      },
    },
    components: { ...security.components, schemas: { Error: errorSchema } },
  };
}

export function registerCalendar(app: FastifyInstance, ctx: ServiceContext, getState: () => CalendarState) {
  app.register(
    async (r) => {
      r.get("/openapi.json", async () => calendarSpec(ctx));
      r.addHook("preHandler", async (req, reply) => {
        if (req.url.endsWith("/openapi.json")) return;
        if (!authorize(ctx, req, reply)) return reply;
        if (await applyFaults(ctx, "calendar", reply)) return reply;
      });
      r.get<{ Querystring: { from?: string; to?: string } }>("/events", async (req) => {
        const { from, to } = req.query;
        return { events: [...getState().events.values()].filter((e) => e.status === "confirmed" && (!from || e.start >= from) && (!to || e.start <= `${to}T23:59:59Z`)) };
      });
      r.post<{ Body: { title?: string; start?: string; end?: string; attendees?: string[] } }>("/events", async (req, reply) => {
        const b = req.body ?? {};
        if (!b.title || !b.start || !b.end) return providerError(reply, 400, "INVALID_REQUEST", "title, start and end are required");
        if (Number.isNaN(Date.parse(b.start)) || Number.isNaN(Date.parse(b.end)) || b.end <= b.start) return providerError(reply, 400, "INVALID_TIME_RANGE", "invalid time range");
        const st = getState();
        st.counter++;
        const ev = { eventId: `EVT-${String(st.counter).padStart(4, "0")}`, title: b.title, start: b.start, end: b.end, attendees: b.attendees ?? [], status: "confirmed" as const };
        st.events.set(ev.eventId, ev);
        return reply.code(201).send(ev);
      });
      r.get<{ Params: { eventId: string } }>("/events/:eventId", async (req, reply) => {
        const ev = getState().events.get(req.params.eventId);
        return ev ?? providerError(reply, 404, "EVENT_NOT_FOUND", "event not found");
      });
      r.delete<{ Params: { eventId: string } }>("/events/:eventId", async (req, reply) => {
        const ev = getState().events.get(req.params.eventId);
        if (!ev) return providerError(reply, 404, "EVENT_NOT_FOUND", "event not found");
        ev.status = "cancelled";
        return ev;
      });
      r.get<{ Querystring: { date?: string } }>("/availability", async (req, reply) => {
        const date = req.query.date;
        if (!date) return providerError(reply, 400, "INVALID_REQUEST", "date is required");
        return { date, busy: [...getState().events.values()].filter((e) => e.status === "confirmed" && e.start.startsWith(date)).map((e) => ({ start: e.start, end: e.end })) };
      });
    },
    { prefix: "/calendar" },
  );
}
