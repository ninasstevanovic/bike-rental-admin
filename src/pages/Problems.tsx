import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchProblems } from "@/api/problems";
import Layout from "@/components/Layout";
import ProblemTable from "@/components/problems/ProblemTable";
import PhotoModal from "@/components/problems/PhotoModal";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function Problems() {
  const queryClient = useQueryClient();
  const { data: problems = [], isLoading } = useQuery({ queryKey: ["problems"], queryFn: fetchProblems });

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);

  const sorted = [...problems].sort((a, b) => b.createdAt - a.createdAt);

  const filtered = sorted
    .filter((p) => statusFilter === "ALL" || p.status === statusFilter)
    .filter(
      (p) =>
        p.bikeId.toLowerCase().includes(search.toLowerCase()) ||
        p.username.toLowerCase().includes(search.toLowerCase())
    );

  return (
    <Layout>
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-foreground">Problems</h2>

        <div className="flex gap-3 flex-wrap">
          <Input
            placeholder="Search by bike ID or username…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="max-w-xs"
          />
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-44">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">All statuses</SelectItem>
              <SelectItem value="OPEN">Open</SelectItem>
              <SelectItem value="IN_PROGRESS">In Progress</SelectItem>
              <SelectItem value="RESOLVED">Resolved</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <ProblemTable
          problems={filtered}
          isLoading={isLoading}
          onViewPhoto={setPhotoUrl}
          onStatusUpdated={() => queryClient.invalidateQueries({ queryKey: ["problems"] })}
        />
      </div>
      {photoUrl && <PhotoModal url={photoUrl} onClose={() => setPhotoUrl(null)} />}
    </Layout>
  );
}
