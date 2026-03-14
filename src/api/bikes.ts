import apiClient from "./client";

export type BikeStatus = "AVAILABLE" | "IN_USE" | "MAINTENANCE" | "DISABLED";

export interface Bike {
  id: string;
  latitude: number;
  longitude: number;
  pricePerHour: number;
  type: string;
  status: BikeStatus;
}

export async function fetchBikes(): Promise<Bike[]> {
  const { data } = await apiClient.get<Bike[]>("/admin/bikes");
  return data;
}

export async function createBike(bike: Bike): Promise<void> {
  await apiClient.post("/admin/bikes", bike);
}

export async function updateBike(id: string, bike: Bike): Promise<void> {
  await apiClient.put(`/admin/bikes/${id}`, bike);
}
