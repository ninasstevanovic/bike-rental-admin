import apiClient from "./client";

export interface Rental {
  id: string;
  bikeId: string;
  username: string;
  startTime: number;
  pricePerHour: number;
  endTime: number | null;
  returnPhotoPath: string | null;
  totalPrice: number | null;
}

export async function fetchRentals(): Promise<Rental[]> {
  const { data } = await apiClient.get<Rental[]>("/admin/rentals");
  return data;
}
