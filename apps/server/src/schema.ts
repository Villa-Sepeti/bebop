import { sqliteTable, text, int, index } from "drizzle-orm/sqlite-core";
import { createId } from "@paralleldrive/cuid2";
import { sql } from "drizzle-orm";
import { relations } from "drizzle-orm";

export const events = sqliteTable(
  "events",
  {
    id: text("id")
      .primaryKey()
      .$defaultFn(() => createId()),
    eventName: text("event_name"),
    createdAt: int("created_at", { mode: "timestamp" }).default(
      sql`(unixepoch())`
    ),
  },
  (t) => [
    index("events_created_at_idx").on(t.createdAt),
    index("events_event_name_created_at_idx").on(t.eventName, t.createdAt),
  ]
);

export const eventsParams = sqliteTable(
  "events_params",
  {
    id: text("id")
      .primaryKey()
      .$defaultFn(() => createId()),
    eventId: text("event_id"),
    paramName: text("param_name"),
    paramValue: text("param_value"),
    createdAt: int("created_at", { mode: "timestamp" }).default(
      sql`(unixepoch())`
    ),
  },
  (t) => [
    index("events_params_event_id_idx").on(t.eventId),
    index("events_params_name_value_idx").on(
      t.paramName,
      t.paramValue,
      t.eventId
    ),
  ]
);

export const eventsTraces = sqliteTable(
  "events_traces",
  {
    id: text("id")
      .primaryKey()
      .$defaultFn(() => createId()),
    eventId: text("event_id"),
    traceData: text("trace_data", { mode: "json" }),
    createdAt: int("created_at", { mode: "timestamp" }).default(
      sql`(unixepoch())`
    ),
  },
  (t) => [index("events_traces_event_id_idx").on(t.eventId)]
);

export const eventsClaims = sqliteTable(
  "events_claims",
  {
    id: text("id")
      .primaryKey()
      .$defaultFn(() => createId()),
    eventId: text("event_id"),
    claimName: text("claim_name"),
    claimValue: text("claim_value"),
    createdAt: int("created_at", { mode: "timestamp" }).default(
      sql`(unixepoch())`
    ),
  },
  (t) => [
    index("events_claims_event_id_idx").on(t.eventId),
    index("events_claims_name_value_idx").on(
      t.claimName,
      t.claimValue,
      t.eventId
    ),
  ]
);

export const eventsRelations = relations(events, ({ many }) => ({
  params: many(eventsParams),
  traces: many(eventsTraces),
  claims: many(eventsClaims),
}));

export const eventsParamsRelations = relations(eventsParams, ({ one }) => ({
  event: one(events, {
    fields: [eventsParams.eventId],
    references: [events.id],
  }),
}));

export const eventsTracesRelations = relations(eventsTraces, ({ one }) => ({
  event: one(events, {
    fields: [eventsTraces.eventId],
    references: [events.id],
  }),
}));

export const eventsClaimsRelations = relations(eventsClaims, ({ one }) => ({
  event: one(events, {
    fields: [eventsClaims.eventId],
    references: [events.id],
  }),
}));
