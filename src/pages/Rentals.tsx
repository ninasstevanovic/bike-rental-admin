import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchRentals } from "@/api/rentals";
import Layout from "@/components/Layout";
import RentalTable from "@/components/rentals/RentalTable";
import PhotoModal from "@/components/rentals/PhotoModal";

export default function Rentals() {
  const { data: rentals = [], isLoading } = useQuery({ queryKey: ["rentals"], queryFn: fetchRentals });
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);

  const sorted = [...rentals].sort((a, b) => b.startTime - a.startTime);

  return (
    <Layout>
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-foreground">Rentals</h2>
        <RentalTable rentals={sorted} isLoading={isLoading} onViewPhoto={setPhotoUrl} />
      </div>
      {photoUrl && <PhotoModal url={photoUrl} onClose={() => setPhotoUrl(null)} />}
    </Layout>
  );
}
