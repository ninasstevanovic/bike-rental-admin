import apiClient from "./client";

export interface LoginResponse {
  ok: boolean;
  role: string;
  token: string;
}

export async function login(username: string, password: string): Promise<LoginResponse> {
  const { data } = await apiClient.post<LoginResponse>("/auth/login", { username, password });
  return data;
}
