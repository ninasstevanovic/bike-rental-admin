import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchBikes, BikeStatus } from "@/api/bikes";
import Layout from "@/components/Layout";
import BikeTable from "@/components/bikes/BikeTable";
import BikeModal from "@/components/bikes/BikeModal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PlusCircle } from "lucide-react";
import type { Bike } from "@/api/bikes";

export default function Bikes() {
  const queryClient = useQueryClient();
  const { data: bikes = [], isLoading } = useQuery({ queryKey: ["bikes"], queryFn: fetchBikes });

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [modalBike, setModalBike] = useState<Bike | null | undefined>(undefined); // undefined = closed

  const filtered = bikes
    .filter((b) => statusFilter === "ALL" || b.status === statusFilter)
    .filter(
      (b) =>
        b.id.toLowerCase().includes(search.toLowerCase()) ||
        b.type.toLowerCase().includes(search.toLowerCase())
    );

  function onSaved() {
    queryClient.invalidateQueries({ queryKey: ["bikes"] });
    setModalBike(undefined);
  }

  return (
    <Layout>
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
          <h2 className="text-2xl font-bold text-foreground">Bikes</h2>
          <Button onClick={() => setModalBike(null)}>
            <PlusCircle className="h-4 w-4 mr-2" />
            Add Bike
          </Button>
        </div>

        <div className="flex gap-3 flex-wrap">
          <Input
            placeholder="Search by ID or type…"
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
              <SelectItem value="AVAILABLE">Available</SelectItem>
              <SelectItem value="IN_USE">In Use</SelectItem>
              <SelectItem value="MAINTENANCE">Maintenance</SelectItem>
              <SelectItem value="DISABLED">Disabled</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <BikeTable
          bikes={filtered}
          isLoading={isLoading}
          onEdit={(bike) => setModalBike(bike)}
        />
      </div>

      {modalBike !== undefined && (
        <BikeModal
          bike={modalBike}
          onClose={() => setModalBike(undefined)}
          onSaved={onSaved}
        />
      )}
    </Layout>
  );
}
