import { useState } from "react";
import SettingsModal from '../SettingsModal';
import { Button } from "@/components/ui/button";

export default function SettingsModalExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-4">
      <Button onClick={() => setOpen(true)}>Открыть настройки</Button>
      <SettingsModal
        open={open}
        onClose={() => setOpen(false)}
        currentLanguage="ru"
        currentGender="not_specified"
        onSave={(settings) => console.log("Saved:", settings)}
      />
    </div>
  );
}
