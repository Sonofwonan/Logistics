import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type { ShipmentWithEvents, InsertShipment, TrackingEvent } from "@shared/schema";

// ─── API Helpers ──────────────────────────────────────────────────────────────

async function fetchJSON<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || "API error");
  }
  return data as T;
}

// ─── API Functions ────────────────────────────────────────────────────────────

export const getShipmentByTracking = (trackingNumber: string) =>
  fetchJSON<ShipmentWithEvents>(`/api/shipments/track/${trackingNumber}`);

export const getAllShipments = () =>
  fetchJSON<ShipmentWithEvents[]>("/api/shipments");

export const createShipment = (data: Partial<InsertShipment>) =>
  fetchJSON<ShipmentWithEvents>("/api/shipments", {
    method: "POST",
    body: JSON.stringify(data),
  });

export const addTrackingEvent = (shipmentId: string, event: Partial<TrackingEvent>) =>
  fetchJSON<TrackingEvent>(`/api/shipments/${shipmentId}/events`, {
    method: "POST",
    body: JSON.stringify(event),
  });

// ─── React Query Hooks ────────────────────────────────────────────────────────

export function useShipment(trackingNumber: string) {
  return useQuery({
    queryKey: ["shipment", trackingNumber],
    queryFn: () => getShipmentByTracking(trackingNumber),
    retry: false,
    enabled: !!trackingNumber,
    refetchInterval: 15000, // Poll every 15s for live updates
  });
}

export function useAllShipments() {
  return useQuery({
    queryKey: ["shipments"],
    queryFn: getAllShipments,
    refetchInterval: 30000,
  });
}

// Re-export for Dashboard compatibility
export const useUserShipments = useAllShipments;

export function useCreateShipment() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createShipment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["shipments"] });
    },
  });
}

export function useAddTrackingEvent() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ shipmentId, event }: { shipmentId: string; event: Partial<TrackingEvent> }) =>
      addTrackingEvent(shipmentId, event),
    onSuccess: (_data, vars) => {
      queryClient.invalidateQueries({ queryKey: ["shipments"] });
      queryClient.invalidateQueries({ queryKey: ["shipment"] });
    },
  });
}
