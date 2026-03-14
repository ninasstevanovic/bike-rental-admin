import { useMutation } from "@tanstack/react-query";
import { updateProblemStatus, type Problem, type ProblemStatus } from "@/api/problems";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { toast } from "sonner";
import { BASE_URL } from "@/api/client";

const statusColors: Record<string, string> = {
  OPEN: "bg-red-100 text-red-800",
  IN_PROGRESS: "bg-yellow-100 text-yellow-800",
  RESOLVED: "bg-green-100 text-green-800",
};

function formatTs(ts: number) {
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(ts));
}

interface Props {
  problems: Problem[];
  isLoading: boolean;
  onViewPhoto: (url: string) => void;
  onStatusUpdated: () => void;
}

function StatusCell({ problem, onStatusUpdated }: { problem: Problem; onStatusUpdated: () => void }) {
  const mutation = useMutation({
    mutationFn: (status: ProblemStatus) => updateProblemStatus(problem.id, status),
    onSuccess: () => {
      toast.success("Status updated.");
      onStatusUpdated();
    },
    onError: () => toast.error("Failed to update status."),
  });

  return (
    <Select
      value={problem.status}
      onValueChange={(v) => mutation.mutate(v as ProblemStatus)}
      disabled={mutation.isPending}
    >
      <SelectTrigger className="h-8 text-xs w-36">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="OPEN">Open</SelectItem>
        <SelectItem value="IN_PROGRESS">In Progress</SelectItem>
        <SelectItem value="RESOLVED">Resolved</SelectItem>
      </SelectContent>
    </Select>
  );
}

export default function ProblemTable({ problems, isLoading, onViewPhoto, onStatusUpdated }: Props) {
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
            <TableHead>Description</TableHead>
            <TableHead>Created At</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Photo</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {problems.length === 0 ? (
            <TableRow>
              <TableCell colSpan={7} className="text-center text-muted-foreground py-8">
                No problems found.
              </TableCell>
            </TableRow>
          ) : (
            problems.map((p) => (
              <TableRow key={p.id}>
                <TableCell className="font-mono text-xs">{p.id}</TableCell>
                <TableCell className="font-mono text-xs">{p.bikeId}</TableCell>
                <TableCell>{p.username}</TableCell>
                <TableCell className="max-w-xs">
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <span className="truncate block cursor-default text-sm">
                        {p.description.length > 60
                          ? p.description.slice(0, 60) + "…"
                          : p.description}
                      </span>
                    </TooltipTrigger>
                    <TooltipContent className="max-w-sm">{p.description}</TooltipContent>
                  </Tooltip>
                </TableCell>
                <TableCell className="text-sm">{formatTs(p.createdAt)}</TableCell>
                <TableCell>
                  <StatusCell problem={p} onStatusUpdated={onStatusUpdated} />
                </TableCell>
                <TableCell>
                  {p.photoPath ? (
                    <img
                      src={`${BASE_URL}/${p.photoPath}`}
                      alt="Problem photo"
                      className="h-10 w-10 object-cover rounded cursor-pointer hover:opacity-80 transition-opacity"
                      onClick={() => onViewPhoto(`${BASE_URL}/${p.photoPath}`)}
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
