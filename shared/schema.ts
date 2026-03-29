import { sql } from "drizzle-orm";
import { pgTable, text, varchar, boolean, real, timestamp, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// ─── Enums ────────────────────────────────────────────────────────────────────

export const trackingStatusEnum = pgEnum("tracking_status", [
  "order_received",
  "picked_up",
  "in_transit",
  "out_for_delivery",
  "delivered",
]);

// ─── Tables ───────────────────────────────────────────────────────────────────

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  fullName: text("full_name"),
  email: text("email"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const shipments = pgTable("shipments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  trackingNumber: varchar("tracking_number", { length: 32 }).notNull().unique(),
  userId: varchar("user_id").references(() => users.id),
  senderName: text("sender_name").notNull(),
  recipientName: text("recipient_name").notNull(),
  recipientPhone: text("recipient_phone"),
  originAddress: text("origin_address").notNull(),
  destinationAddress: text("destination_address").notNull(),
  serviceType: text("service_type").notNull().default("Veritas Standard"),
  weightLbs: real("weight_lbs"),
  dimensions: text("dimensions"),
  description: text("description"),
  signatureRequired: boolean("signature_required").default(false),
  estimatedDelivery: text("estimated_delivery"),
  currentStatus: trackingStatusEnum("current_status").notNull().default("order_received"),
  driverName: text("driver_name"),
  driverVehicle: text("driver_vehicle"),
  driverRating: real("driver_rating"),
  etaMinutes: real("eta_minutes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const trackingEvents = pgTable("tracking_events", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  shipmentId: varchar("shipment_id").notNull().references(() => shipments.id),
  status: trackingStatusEnum("status").notNull(),
  location: text("location").notNull(),
  description: text("description").notNull(),
  timestamp: timestamp("timestamp").defaultNow().notNull(),
});

// ─── Insert Schemas ───────────────────────────────────────────────────────────

export const insertUserSchema = createInsertSchema(users).omit({ id: true, createdAt: true });
export const insertShipmentSchema = createInsertSchema(shipments).omit({ id: true, createdAt: true, updatedAt: true, trackingNumber: true });
export const insertTrackingEventSchema = createInsertSchema(trackingEvents).omit({ id: true });

// ─── Types ────────────────────────────────────────────────────────────────────

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertShipment = z.infer<typeof insertShipmentSchema>;
export type Shipment = typeof shipments.$inferSelect;

export type InsertTrackingEvent = z.infer<typeof insertTrackingEventSchema>;
export type TrackingEvent = typeof trackingEvents.$inferSelect;

export type TrackingStatus = typeof trackingStatusEnum.enumValues[number];

// ─── Composite Types ──────────────────────────────────────────────────────────

export type ShipmentWithEvents = Shipment & { events: TrackingEvent[] };
