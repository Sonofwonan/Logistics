import { eq, desc } from "drizzle-orm";
import { db } from "./db";
import {
  users, shipments, trackingEvents,
  type User, type InsertUser,
  type Shipment, type InsertShipment, type ShipmentWithEvents,
  type TrackingEvent, type InsertTrackingEvent,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Shipments
  getShipment(id: string): Promise<ShipmentWithEvents | undefined>;
  getShipmentByTrackingNumber(trackingNumber: string): Promise<ShipmentWithEvents | undefined>;
  getUserShipments(userId: string): Promise<ShipmentWithEvents[]>;
  createShipment(shipment: InsertShipment): Promise<Shipment>;
  updateShipmentStatus(id: string, status: Shipment["currentStatus"]): Promise<Shipment | undefined>;
  getAllShipments(): Promise<ShipmentWithEvents[]>;

  // Tracking Events
  addTrackingEvent(event: InsertTrackingEvent): Promise<TrackingEvent>;
}

export class DrizzleStorage implements IStorage {
  // ─── Users ───────────────────────────────────────────────────────────────

  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  // ─── Shipments ────────────────────────────────────────────────────────────

  private async attachEvents(shipment: Shipment): Promise<ShipmentWithEvents> {
    const events = await db
      .select()
      .from(trackingEvents)
      .where(eq(trackingEvents.shipmentId, shipment.id))
      .orderBy(trackingEvents.timestamp);
    return { ...shipment, events };
  }

  async getShipment(id: string): Promise<ShipmentWithEvents | undefined> {
    const [shipment] = await db.select().from(shipments).where(eq(shipments.id, id));
    if (!shipment) return undefined;
    return this.attachEvents(shipment);
  }

  async getShipmentByTrackingNumber(trackingNumber: string): Promise<ShipmentWithEvents | undefined> {
    const [shipment] = await db
      .select()
      .from(shipments)
      .where(eq(shipments.trackingNumber, trackingNumber.toUpperCase()));
    if (!shipment) return undefined;
    return this.attachEvents(shipment);
  }

  async getUserShipments(userId: string): Promise<ShipmentWithEvents[]> {
    const results = await db
      .select()
      .from(shipments)
      .where(eq(shipments.userId, userId))
      .orderBy(desc(shipments.createdAt));
    return Promise.all(results.map((s) => this.attachEvents(s)));
  }

  async getAllShipments(): Promise<ShipmentWithEvents[]> {
    const results = await db.select().from(shipments).orderBy(desc(shipments.createdAt));
    return Promise.all(results.map((s) => this.attachEvents(s)));
  }

  async createShipment(insertShipment: InsertShipment): Promise<Shipment> {
    const trackingNumber = `VT-${Date.now().toString().slice(-8)}`;
    const [shipment] = await db
      .insert(shipments)
      .values({ ...insertShipment, trackingNumber })
      .returning();
    
    // Auto-create the first event
    await db.insert(trackingEvents).values({
      shipmentId: shipment.id,
      status: "order_received",
      location: insertShipment.originAddress,
      description: "Order Info Received",
    });

    return shipment;
  }

  async updateShipmentStatus(id: string, status: Shipment["currentStatus"]): Promise<Shipment | undefined> {
    const [updated] = await db
      .update(shipments)
      .set({ currentStatus: status, updatedAt: new Date() })
      .where(eq(shipments.id, id))
      .returning();
    return updated;
  }

  // ─── Tracking Events ──────────────────────────────────────────────────────

  async addTrackingEvent(event: InsertTrackingEvent): Promise<TrackingEvent> {
    const [created] = await db.insert(trackingEvents).values(event).returning();
    return created;
  }
}

export const storage = new DrizzleStorage();
