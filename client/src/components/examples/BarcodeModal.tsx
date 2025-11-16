import { useState } from "react";
import BarcodeModal from '../BarcodeModal';
import { Button } from "@/components/ui/button";

export default function BarcodeModalExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-4">
      <Button onClick={() => setOpen(true)}>Показать штрихкод</Button>
      <BarcodeModal
        open={open}
        onClose={() => setOpen(false)}
        cardNumber="2040567891234"
        userName="Иван Иванов"
      />
    </div>
  );
}
