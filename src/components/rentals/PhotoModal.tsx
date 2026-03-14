import { Dialog, DialogContent } from "@/components/ui/dialog";

interface Props {
  url: string;
  onClose: () => void;
}

export default function PhotoModal({ url, onClose }: Props) {
  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-2xl p-2">
        <img src={url} alt="Full size" className="w-full h-auto rounded" />
      </DialogContent>
    </Dialog>
  );
}
