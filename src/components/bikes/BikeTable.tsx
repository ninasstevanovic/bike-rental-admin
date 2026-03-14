import type { Bike } from "@/api/bikes";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Pencil } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

const statusColors: Record<string, string> = {
  AVAILABLE: "bg-green-100 text-green-800",
  IN_USE: "bg-blue-100 text-blue-800",
  MAINTENANCE: "bg-yellow-100 text-yellow-800",
  DISABLED: "bg-red-100 text-red-800",
};

interface Props {
  bikes: Bike[];
  isLoading: boolean;
  onEdit: (bike: Bike) => void;
}

export default function BikeTable({ bikes, isLoading, onEdit }: Props) {
  if (isLoading) {
    return (
      <div className="space-y-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="h-10 w-full" />
        ))}
      </div>
    );
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>ID</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Price/Hr</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Latitude</TableHead>
            <TableHead>Longitude</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {bikes.length === 0 ? (
            <TableRow>
              <TableCell colSpan={7} className="text-center text-muted-foreground py-8">
                No bikes found.
              </TableCell>
            </TableRow>
          ) : (
            bikes.map((bike) => (
              <TableRow key={bike.id}>
                <TableCell className="font-mono text-xs">{bike.id}</TableCell>
                <TableCell>{bike.type}</TableCell>
                <TableCell>€{bike.pricePerHour.toFixed(2)}</TableCell>
                <TableCell>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${statusColors[bike.status]}`}>
                    {bike.status.replace("_", " ")}
                  </span>
                </TableCell>
                <TableCell>{bike.latitude.toFixed(5)}</TableCell>
                <TableCell>{bike.longitude.toFixed(5)}</TableCell>
                <TableCell className="text-right">
                  <Button size="sm" variant="outline" onClick={() => onEdit(bike)}>
                    <Pencil className="h-3 w-3 mr-1" />
                    Edit
                  </Button>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
