import type { Rental } from "@/api/rentals";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { BASE_URL } from "@/api/client";

function formatTs(ts: number | null) {
  if (!ts) return "—";
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(ts));
}

interface Props {
  rentals: Rental[];
  isLoading: boolean;
  onViewPhoto: (url: string) => void;
}

export default function RentalTable({ rentals, isLoading, onViewPhoto }: Props) {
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
            <TableHead>Bike ID</TableHead>
            <TableHead>Username</TableHead>
            <TableHead>Start Time</TableHead>
            <TableHead>End Time</TableHead>
            <TableHead>Price/Hr</TableHead>
            <TableHead>Total Price</TableHead>
            <TableHead>Photo</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rentals.length === 0 ? (
            <TableRow>
              <TableCell colSpan={8} className="text-center text-muted-foreground py-8">
                No rentals found.
              </TableCell>
            </TableRow>
          ) : (
            rentals.map((r) => (
              <TableRow key={r.id}>
                <TableCell className="font-mono text-xs">{r.id}</TableCell>
                <TableCell className="font-mono text-xs">{r.bikeId}</TableCell>
                <TableCell>{r.username}</TableCell>
                <TableCell className="text-sm">{formatTs(r.startTime)}</TableCell>
                <TableCell className="text-sm">{formatTs(r.endTime)}</TableCell>
                <TableCell>€{r.pricePerHour.toFixed(2)}</TableCell>
                <TableCell>{r.totalPrice != null ? `€${r.totalPrice.toFixed(2)}` : "—"}</TableCell>
                <TableCell>
                  {r.returnPhotoPath ? (
                    <img
                      src={`${BASE_URL}/${r.returnPhotoPath}`}
                      alt="Return photo"
                      className="h-10 w-10 object-cover rounded cursor-pointer hover:opacity-80 transition-opacity"
                      onClick={() => onViewPhoto(`${BASE_URL}/${r.returnPhotoPath}`)}
                    />
                  ) : (
                    <span className="text-muted-foreground text-xs">—</span>
                  )}
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
