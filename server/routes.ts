import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertShipmentSchema, insertTrackingEventSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  // ─── Shipments ─────────────────────────────────────────────────────────────

  // GET /api/shipments - List all shipments (or user's shipments)
  app.get("/api/shipments", async (req, res) => {
    try {
      const { userId } = req.query;
      const shipments = userId
        ? await storage.getUserShipments(userId as string)
        : await storage.getAllShipments();
      res.json(shipments);
    } catch (err: any) {
      res.status(500).json({ message: err.message });
    }
  });

  // GET /api/shipments/track/:trackingNumber - Track by tracking number
  app.get("/api/shipments/track/:trackingNumber", async (req, res) => {
    try {
      const shipment = await storage.getShipmentByTrackingNumber(req.params.trackingNumber);
      if (!shipment) {
        return res.status(404).json({ message: "Shipment not found" });
      }
      res.json(shipment);
    } catch (err: any) {
      res.status(500).json({ message: err.message });
    }
  });

  // GET /api/shipments/:id - Get shipment by ID
  app.get("/api/shipments/:id", async (req, res) => {
    try {
      const shipment = await storage.getShipment(req.params.id);
      if (!shipment) {
        return res.status(404).json({ message: "Shipment not found" });
      }
      res.json(shipment);
    } catch (err: any) {
      res.status(500).json({ message: err.message });
    }
  });

  // POST /api/shipments - Create a new shipment
  app.post("/api/shipments", async (req, res) => {
    try {
      const parsed = insertShipmentSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid data", errors: parsed.error.flatten() });
      }
      const shipment = await storage.createShipment(parsed.data);
      res.status(201).json(shipment);
    } catch (err: any) {
      res.status(500).json({ message: err.message });
    }
  });

  // PATCH /api/shipments/:id/status - Update shipment status
  app.patch("/api/shipments/:id/status", async (req, res) => {
    try {
      const { status } = req.body;
      if (!status) {
        return res.status(400).json({ message: "status is required" });
      }
      const updated = await storage.updateShipmentStatus(req.params.id, status);
      if (!updated) {
        return res.status(404).json({ message: "Shipment not found" });
      }
      res.json(updated);
    } catch (err: any) {
      res.status(500).json({ message: err.message });
    }
  });

  // ─── Tracking Events ────────────────────────────────────────────────────────

  // POST /api/shipments/:id/events - Add a tracking event
  app.post("/api/shipments/:id/events", async (req, res) => {
    try {
      const parsed = insertTrackingEventSchema.safeParse({
        ...req.body,
        shipmentId: req.params.id,
      });
      if (!parsed.success) {
        return res.status(400).json({ message: "Invalid data", errors: parsed.error.flatten() });
      }
      const event = await storage.addTrackingEvent(parsed.data);

      // Also advance the shipment's current status
      await storage.updateShipmentStatus(req.params.id, parsed.data.status);

      res.status(201).json(event);
    } catch (err: any) {
      res.status(500).json({ message: err.message });
    }
  });

  // ─── Health Check ──────────────────────────────────────────────────────────
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  return httpServer;
}
