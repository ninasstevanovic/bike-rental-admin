import apiClient from "./client";

export type ProblemStatus = "OPEN" | "IN_PROGRESS" | "RESOLVED";

export interface Problem {
  id: string;
  bikeId: string;
  username: string;
  description: string;
  createdAt: number;
  photoPath: string | null;
  status: ProblemStatus;
}

export async function fetchProblems(): Promise<Problem[]> {
  const { data } = await apiClient.get<Problem[]>("/admin/problems");
  return data;
}

export async function updateProblemStatus(id: string, status: ProblemStatus): Promise<void> {
  await apiClient.put(`/admin/problems/${id}`, { status });
}
