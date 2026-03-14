import { useState, useEffect } from "react";
import { useMutation } from "@tanstack/react-query";
import { createBike, updateBike, type Bike, type BikeStatus } from "@/api/bikes";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";

interface Props {
  bike: Bike | null; // null = create mode
  onClose: () => void;
  onSaved: () => void;
}

const defaultForm: Bike = {
  id: "",
  type: "",
  latitude: 0,
  longitude: 0,
  pricePerHour: 0,
  status: "AVAILABLE",
};

export default function BikeModal({ bike, onClose, onSaved }: Props) {
  const isEdit = bike !== null;
  const [form, setForm] = useState<Bike>(bike ?? defaultForm);
  const [errors, setErrors] = useState<Partial<Record<keyof Bike, string>>>({});

  useEffect(() => {
    setForm(bike ?? defaultForm);
    setErrors({});
  }, [bike]);

  function validate(): boolean {
    const e: Partial<Record<keyof Bike, string>> = {};
    if (!form.id.trim()) e.id = "ID is required";
    if (!form.type.trim()) e.type = "Type is required";
    if (isNaN(form.latitude)) e.latitude = "Must be a number";
    if (isNaN(form.longitude)) e.longitude = "Must be a number";
    if (isNaN(form.pricePerHour) || form.pricePerHour < 0) e.pricePerHour = "Must be ≥ 0";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  const mutation = useMutation({
    mutationFn: () =>
      isEdit ? updateBike(form.id, form) : createBike(form),
    onSuccess: () => {
      toast.success(isEdit ? "Bike updated." : "Bike created.");
      onSaved();
    },
    onError: () => {
      toast.error("Failed to save bike.");
    },
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (validate()) mutation.mutate();
  }

  function field(key: keyof Bike, label: string, type = "text") {
    return (
      <div className="space-y-1">
        <Label htmlFor={key}>{label}</Label>
        <Input
          id={key}
          type={type}
          value={(form[key] as string | number) ?? ""}
          onChange={(e) => {
            const val = type === "number" ? parseFloat(e.target.value) : e.target.value;
            setForm((f) => ({ ...f, [key]: val }));
          }}
          disabled={isEdit && key === "id"}
        />
        {errors[key] && <p className="text-xs text-destructive">{errors[key]}</p>}
      </div>
    );
  }

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{isEdit ? "Edit Bike" : "Add Bike"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 py-2">
          {field("id", "Bike ID")}
          {field("type", "Type")}
          {field("latitude", "Latitude", "number")}
          {field("longitude", "Longitude", "number")}
          {field("pricePerHour", "Price per Hour (€)", "number")}

          <div className="space-y-1">
            <Label>Status</Label>
            <Select
              value={form.status}
              onValueChange={(v) => setForm((f) => ({ ...f, status: v as BikeStatus }))}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="AVAILABLE">Available</SelectItem>
                <SelectItem value="IN_USE">In Use</SelectItem>
                <SelectItem value="MAINTENANCE">Maintenance</SelectItem>
                <SelectItem value="DISABLED">Disabled</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={mutation.isPending}>
              {mutation.isPending ? "Saving…" : "Save"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
