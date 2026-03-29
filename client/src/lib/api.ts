import { useQuery } from "@tanstack/react-query";

// Mock types representing the future Supabase/Render database schema
export type TrackingStatus = 'order_received' | 'picked_up' | 'in_transit' | 'out_for_delivery' | 'delivered';

export interface TrackingEvent {
  id: string;
  tracking_id: string;
  status: TrackingStatus;
  location: string;
  description: string;
  timestamp: string;
}

export interface Shipment {
  id: string;
  tracking_number: string;
  sender_name: string;
  recipient_name: string;
  destination: string;
  service_type: string;
  weight_lbs: number;
  signature_required: boolean;
  estimated_delivery: string;
  current_status: TrackingStatus;
  driver_name?: string;
  driver_vehicle?: string;
  driver_rating?: number;
  eta_minutes?: number;
  events: TrackingEvent[];
}

// Simulated delay to mimic network request
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Mock Data
const MOCK_SHIPMENTS: Record<string, Shipment> = {
  "VT-84729105": {
    id: "uuid-1",
    tracking_number: "VT-84729105",
    sender_name: "TechStore Inc.",
    recipient_name: "Jane Doe",
    destination: "New York, NY",
    service_type: "Veritas Express",
    weight_lbs: 4.2,
    signature_required: true,
    estimated_delivery: "Today by 2:00 PM",
    current_status: "out_for_delivery",
    driver_name: "Michael R.",
    driver_vehicle: "Silver Ford Transit • V-9924",
    driver_rating: 4.9,
    eta_minutes: 15,
    events: [
      { id: "e1", tracking_id: "uuid-1", status: "order_received", location: "Los Angeles, CA", description: "Order Info Received", timestamp: "Oct 24, 08:30 AM" },
      { id: "e2", tracking_id: "uuid-1", status: "picked_up", location: "Los Angeles, CA", description: "Picked Up by Courier", timestamp: "Oct 24, 11:15 AM" },
      { id: "e3", tracking_id: "uuid-1", status: "in_transit", location: "Denver, CO", description: "In Transit to Destination", timestamp: "Oct 25, 04:20 AM" },
      { id: "e4", tracking_id: "uuid-1", status: "out_for_delivery", location: "New York, NY", description: "Out for Delivery", timestamp: "Today, 07:45 AM" },
    ]
  },
  "VT-11223344": {
    id: "uuid-2",
    tracking_number: "VT-11223344",
    sender_name: "Global Goods",
    recipient_name: "John Smith",
    destination: "Chicago, IL",
    service_type: "Veritas Standard",
    weight_lbs: 12.5,
    signature_required: false,
    estimated_delivery: "Tomorrow by 8:00 PM",
    current_status: "in_transit",
    events: [
      { id: "e1", tracking_id: "uuid-2", status: "order_received", location: "Miami, FL", description: "Order Info Received", timestamp: "Oct 25, 09:00 AM" },
      { id: "e2", tracking_id: "uuid-2", status: "picked_up", location: "Miami, FL", description: "Picked Up by Courier", timestamp: "Oct 25, 02:30 PM" },
      { id: "e3", tracking_id: "uuid-2", status: "in_transit", location: "Dallas, TX", description: "Arrived at Sort Facility", timestamp: "Today, 01:15 AM" },
    ]
  }
};

// API Functions (To be replaced with real fetch calls later)
export const getShipment = async (trackingNumber: string): Promise<Shipment> => {
  await delay(800); // Simulate network
  const shipment = MOCK_SHIPMENTS[trackingNumber.toUpperCase()];
  if (!shipment) {
    throw new Error("Shipment not found");
  }
  return shipment;
};

// React Query Hooks
export function useShipment(trackingNumber: string) {
  return useQuery({
    queryKey: ['shipment', trackingNumber],
    queryFn: () => getShipment(trackingNumber),
    retry: false,
    enabled: !!trackingNumber
  });
}

export const getUserShipments = async (): Promise<Shipment[]> => {
  await delay(600);
  return Object.values(MOCK_SHIPMENTS);
};

export function useUserShipments() {
  return useQuery({
    queryKey: ['user-shipments'],
    queryFn: getUserShipments,
  });
}
