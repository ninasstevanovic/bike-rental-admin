import { useQuery } from "@tanstack/react-query";
import { fetchBikes } from "@/api/bikes";
import { fetchRentals } from "@/api/rentals";
import { fetchProblems } from "@/api/problems";
import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Bike, Receipt, AlertTriangle, Activity } from "lucide-react";

const statusColors: Record<string, string> = {
  AVAILABLE: "bg-green-100 text-green-800",
  IN_USE: "bg-blue-100 text-blue-800",
  MAINTENANCE: "bg-yellow-100 text-yellow-800",
  DISABLED: "bg-red-100 text-red-800",
};

export default function Dashboard() {
  const { data: bikes = [] } = useQuery({ queryKey: ["bikes"], queryFn: fetchBikes });
  const { data: rentals = [] } = useQuery({ queryKey: ["rentals"], queryFn: fetchRentals });
  const { data: problems = [] } = useQuery({ queryKey: ["problems"], queryFn: fetchProblems });

  const activeRentals = rentals.filter((r) => r.endTime === null).length;
  const openProblems = problems.filter((p) => p.status === "OPEN").length;

  const bikesByStatus = bikes.reduce<Record<string, number>>((acc, bike) => {
    acc[bike.status] = (acc[bike.status] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <Layout>
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-foreground">Dashboard</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <SummaryCard title="Total Bikes" value={bikes.length} icon={<Bike className="h-5 w-5" />} />
          <SummaryCard title="Active Rentals" value={activeRentals} icon={<Activity className="h-5 w-5" />} />
          <SummaryCard title="Open Problems" value={openProblems} icon={<AlertTriangle className="h-5 w-5" />} />
          <SummaryCard title="Total Rentals" value={rentals.length} icon={<Receipt className="h-5 w-5" />} />
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Bikes by Status</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-3">
            {(["AVAILABLE", "IN_USE", "MAINTENANCE", "DISABLED"] as const).map((status) => (
              <div key={status} className="flex items-center gap-2">
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${statusColors[status]}`}>
                  {status.replace("_", " ")}
                </span>
                <span className="text-sm font-medium text-foreground">{bikesByStatus[status] ?? 0}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}

function SummaryCard({ title, value, icon }: { title: string; value: number; icon: React.ReactNode }) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        <span className="text-muted-foreground">{icon}</span>
      </CardHeader>
      <CardContent>
        <p className="text-3xl font-bold text-foreground">{value}</p>
      </CardContent>
    </Card>
  );
}
